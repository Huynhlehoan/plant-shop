from database import SessionLocal, Base, engine
from models import Product

Base.metadata.create_all(bind=engine)

db = SessionLocal()

PLANTS = [
    Product(id="p1", name="Monstera Deliciosa", price=18.5, category="Indoor", image="https://images.pexels.com/photos/3125195/pexels-photo-3125195.jpeg"),
    Product(id="p2", name="Snake Plant", price=12.0, category="Indoor", image="https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg"),
    Product(id="p3", name="Aloe Vera", price=10.0, category="Succulent", image="https://images.pexels.com/photos/904621/pexels-photo-904621.jpeg"),
    Product(id="p4", name="Jade Plant", price=14.0, category="Succulent", image="https://images.pexels.com/photos/2894950/pexels-photo-2894950.jpeg"),
    Product(id="p5", name="Areca Palm", price=25.0, category="Outdoor", image="https://images.pexels.com/photos/3126442/pexels-photo-3126442.jpeg"),
    Product(id="p6", name="Fiddle Leaf Fig", price=28.0, category="Indoor", image="https://images.pexels.com/photos/5726036/pexels-photo-5726036.jpegA"),
]

db.add_all(PLANTS)
db.commit()
db.close()

print("✅ Seeded products into database!")
