import os
from sqlalchemy import create_engine, text

db_url = 'postgresql://postgres:xQLy5KXBhJniGO89DXWy9bloIaDZItsRkreCyCI9G3NKtcc1AtrfVJ3kHimXl9J9@178.104.254.28:5433/postgres'
engine = create_engine(db_url)

with engine.connect() as conn:
    # Update tier
    conn.execute(text("UPDATE users SET tier = 'executive' WHERE username = 'j2022eico2'"))
    conn.commit()
    print("Updated successfully")
    
    # Check current tier
    result = conn.execute(text("SELECT username, tier FROM users WHERE username = 'j2022eico2'")).fetchone()
    print("Current state:", result)
