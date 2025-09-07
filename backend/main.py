# main.py
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from sqlalchemy import create_engine, Column, String, Float, Integer
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session

# ====== DATABASE ======
SQLALCHEMY_DATABASE_URL = "sqlite:///./plants.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# ====== MODELS ======
class Product(Base):
    __tablename__ = "products"
    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    price = Column(Float)
    category = Column(String)
    image = Column(String)

class CartItem(Base):
    __tablename__ = "cart"
    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    price = Column(Float)
    qty = Column(Integer, default=1)
    image = Column(String)

Base.metadata.create_all(bind=engine)

# ====== SCHEMAS ======
class ProductSchema(BaseModel):
    id: str
    name: str
    price: float
    category: str
    image: str
    class Config:
        orm_mode = True

class CartItemSchema(BaseModel):
    id: str
    name: str
    price: float
    qty: int
    image: str
    class Config:
        orm_mode = True

# ====== FASTAPI APP ======
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # FE vite
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ====== DEPENDENCY ======
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ====== SEED DATA ======
def seed_data(db: Session):
    if db.query(Product).count() == 0:
        plants = [
            Product(id="p1", name="Monstera Deliciosa", price=18.5, category="Indoor", image="https://images.pexels.com/photos/3125195/pexels-photo-3125195.jpeg"),
            Product(id="p2", name="Snake Plant", price=12.0, category="Indoor", image="https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg"),
            Product(id="p3", name="Aloe Vera", price=10.0, category="Succulent", image="https://images.pexels.com/photos/904621/pexels-photo-904621.jpeg"),
            Product(id="p4", name="Jade Plant", price=14.0, category="Succulent", image="https://images.pexels.com/photos/2894950/pexels-photo-2894950.jpeg"),
            Product(id="p5", name="Areca Palm", price=25.0, category="Outdoor", image="https://images.pexels.com/photos/3126442/pexels-photo-3126442.jpeg"),
            Product(id="p6", name="Fiddle Leaf Fig", price=28.0, category="Indoor", image="https://images.pexels.com/photos/5726036/pexels-photo-5726036.jpeg"),
        ]
        db.add_all(plants)
        db.commit()

@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    seed_data(db)
    db.close()

# ====== API ROUTES ======
@app.get("/products", response_model=List[ProductSchema])
def get_products(db: Session = Depends(get_db)):
    return db.query(Product).all()

@app.get("/cart")
def get_cart(db: Session = Depends(get_db)):
    items = db.query(CartItem).all()
    total_qty = sum(i.qty for i in items)
    total_cost = sum(i.qty * i.price for i in items)
    return {"items": items, "totalQty": total_qty, "totalCost": total_cost}

@app.post("/cart/add/{product_id}")
def add_to_cart(product_id: str, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    existing = db.query(CartItem).filter(CartItem.id == product_id).first()
    if existing:
        return {"message": "Already in cart"}
    new_item = CartItem(id=product.id, name=product.name, price=product.price, qty=1, image=product.image)
    db.add(new_item)
    db.commit()
    return {"message": "Added to cart"}

@app.post("/cart/increase/{product_id}")
def increase(product_id: str, db: Session = Depends(get_db)):
    item = db.query(CartItem).filter(CartItem.id == product_id).first()
    if item:
        item.qty += 1
        db.commit()
    return {"cart": db.query(CartItem).all()}

@app.post("/cart/decrease/{product_id}")
def decrease(product_id: str, db: Session = Depends(get_db)):
    item = db.query(CartItem).filter(CartItem.id == product_id).first()
    if item:
        item.qty -= 1
        if item.qty <= 0:
            db.delete(item)
        db.commit()
    return {"cart": db.query(CartItem).all()}

@app.delete("/cart/remove/{product_id}")
def remove_item(product_id: str, db: Session = Depends(get_db)):
    item = db.query(CartItem).filter(CartItem.id == product_id).first()
    if item:
        db.delete(item)
        db.commit()
    return {"message": "Removed", "cart": db.query(CartItem).all()}
