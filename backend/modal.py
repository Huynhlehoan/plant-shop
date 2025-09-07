from sqlalchemy import Column, String, Float, Integer
from database import Base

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
