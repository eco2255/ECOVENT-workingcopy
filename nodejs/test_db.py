import os
import pymysql
from urllib.parse import urlparse

# Load DATABASE_URL from .env
from dotenv import load_dotenv
load_dotenv()

DATABASE_URL = os.getenv('DATABASE_URL')
if not DATABASE_URL:
    print("DATABASE_URL not found in .env")
    exit(1)

# Parse the URL
parsed = urlparse(DATABASE_URL)
user = parsed.username
password = parsed.password
host = parsed.hostname
port = parsed.port
database = parsed.path.lstrip('/')

# Connect to MySQL
try:
    connection = pymysql.connect(
        host=host,
        user=user,
        password=password,
        database=database,
        port=port,
        charset='utf8mb4',
        cursorclass=pymysql.cursors.DictCursor
    )
    print("Connected to database successfully")

    with connection.cursor() as cursor:
        # Check if table exists
        cursor.execute("SHOW TABLES LIKE 'quote_requests'")
        result = cursor.fetchone()
        if result:
            print("Table 'quote_requests' exists")
        else:
            print("Table 'quote_requests' does not exist")
            connection.close()
            exit(1)

        # Try to insert the record
        sql = """
        INSERT INTO quote_requests (name, email, phone, company, projectType, projectDetails, budget, timeline)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """
        data = (
            'mohammed',
            'mohammed99@hotmail.com',
            '054546852',
            'ventlation',
            'تهوية مستشفيات',
            '300*400',
            '500,000 - 1,000,000 ريال',
            'متوسط المدى (3-6 أشهر)'
        )
        try:
            cursor.execute(sql, data)
            connection.commit()
            print("Record inserted successfully")
            # Get the inserted ID
            inserted_id = cursor.lastrowid
            print(f"Inserted record ID: {inserted_id}")
            # Select the record back
            cursor.execute("SELECT * FROM quote_requests WHERE id = %s", (inserted_id,))
            result = cursor.fetchone()
            print("Inserted record:")
            for key, value in result.items():
                print(f"  {key}: {value}")
        except Exception as e:
            print(f"Error inserting record: {e}")

    connection.close()

except Exception as e:
    print(f"Error connecting to database: {e}")