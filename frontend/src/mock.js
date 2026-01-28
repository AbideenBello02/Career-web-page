// Mock data for Abideen Bello's Python Portfolio

export const profileData = {
  name: "Abideen Bello",
  title: "Network & Systems Engineer | Python Developer",
  location: "Passau, Germany",
  email: "belloabideen99@gmail.com",
  phone: "+4917655861298",
  summary: "Motivated Network and Systems Engineer with expertise in cloud technologies, network infrastructure, and Python automation. Combining hands-on networking experience with modern DevOps practices and Python scripting to build efficient, scalable solutions.",
  linkedin: "https://linkedin.com/in/abideenbello",
  github: "https://github.com/abideenbello"
};

export const skills = [
  {
    category: "Cloud & Infrastructure",
    items: ["AWS (VPC, EC2, S3, IAM)", "Terraform", "Docker", "Kubernetes", "Active Directory"]
  },
  {
    category: "Networking",
    items: ["Cisco CCNA", "Routing & Switching", "Firewalls", "VPN", "Network Security"]
  },
  {
    category: "Programming",
    items: ["Python", "Shell Scripting", "Automation", "Pandas", "NumPy"]
  },
  {
    category: "DevOps & Monitoring",
    items: ["CI/CD (Jenkins, GitHub Actions)", "Ansible", "Wireshark", "CloudWatch", "SIEM"]
  }
];

export const certifications = [
  {
    name: "Cisco CCNA",
    issuer: "Cisco",
    date: "June 2024",
    icon: "award"
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "December 2024",
    icon: "cloud"
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    date: "August 2024",
    icon: "shield"
  }
];

export const pythonProjects = [
  {
    id: 1,
    category: "Basic Python",
    title: "Web Scraping with BeautifulSoup",
    description: "Extract top articles from Hacker News and movie rankings from Empire Online",
    code: `from bs4 import BeautifulSoup
import requests

# Scrape Hacker News
response = requests.get("https://news.ycombinator.com/")
html_page = response.text
soup = BeautifulSoup(html_page, "html.parser")

# Get top article
link = soup.select(selector=".titleline")[0]
article_text = link.getText()
article_link = link.get("href")

# Get upvotes
upvote = soup.find_all(name="span", class_="score")
all_upvotes = [int(vote.getText().split()[0]) for vote in upvote]
max_upvote = max(all_upvotes)
max_index = all_upvotes.index(max_upvote)

print(f"Top Article: {article_text}")
print(f"Upvotes: {max_upvote}")

# Scrape movie rankings
response_movies = requests.get(
    "https://web.archive.org/web/20200518073855/"
    "https://www.empireonline.com/movies/features/best-movies-2/"
)
data = response_movies.text
soup = BeautifulSoup(data, "html.parser")

titles = soup.find_all(name="h3", class_="title")
movie_list = [title.text for title in titles][::-1]

# Save to file
with open("movies.txt", 'a') as file:
    for item in movie_list:
        x = item.split(" ", 1)
        file.write(x[1] + "\\n")`,
    tags: ["BeautifulSoup", "Web Scraping", "Requests", "HTML Parsing"]
  },
  {
    id: 2,
    category: "Basic Python",
    title: "Amazon Price Tracker with Email Alerts",
    description: "Monitor Amazon product prices and send email notifications when price drops",
    code: `from bs4 import BeautifulSoup
import requests
import smtplib

my_email = "your_email@gmail.com"
password = "your_app_password"

url = "https://www.amazon.de/-/en/HUAWEI-AX3-Devices-Gigabit-Warranty/dp/B0922P1WQJ"

header = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) "
                  "Chrome/110.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9,de;q=0.8"
}

response = requests.get(url=url, headers=header)
data = response.content

soup = BeautifulSoup(data, "html.parser")

# Extract price
price_tag = soup.find(name="span", class_="a-price-whole")
price = int(price_tag.text.replace(".", ""))

# Extract product name
product_name = soup.find("span", id="productTitle").get_text().strip()
product_name = product_name.split(',')[0]

# Send email if price drops
if price < 35:
    with smtplib.SMTP("smtp.gmail.com") as connection:
        connection.starttls()
        connection.login(user=my_email, password=password)
        connection.sendmail(
            from_addr=my_email,
            to_addrs="recipient@gmail.com",
            msg=f"Subject: Price Drop Alert for {product_name}\\n\\n"
                f"The product price is now {price} euros."
        )`,
    tags: ["Web Scraping", "BeautifulSoup", "Email", "SMTP", "Automation"]
  },
  {
    id: 3,
    category: "Basic Python",
    title: "Automated Birthday Wisher",
    description: "Send personalized birthday emails automatically using CSV data and email templates",
    code: `import random
import pandas
import smtplib
import datetime

my_email = "your_email@gmail.com"
password = "your_app_password"

# Get today's date
today = datetime.datetime.now()
today_month = today.month
today_day = today.day
today_tuple = (today_month, today_day)

# Load birthday data from CSV
birthday_data = pandas.read_csv("birthdays.csv")
birthday_tuple = {
    (data_row.month, data_row.day): data_row 
    for (index, data_row) in birthday_data.iterrows()
}

# Check if today matches any birthday
if today_tuple in birthday_tuple:
    birthday_person = birthday_tuple[today_tuple]
    
    # Select random letter template
    file_path = f"letter_templates/letter_{random.randint(1,3)}.txt"
    with open(file_path) as file:
        content = file.read()
        message = content.replace("[NAME]", birthday_person.name)
    
    # Send birthday email
    with smtplib.SMTP("smtp.gmail.com") as connection:
        connection.starttls()
        connection.login(user=my_email, password=password)
        connection.sendmail(
            from_addr=my_email,
            to_addrs=birthday_person.email,
            msg=f"Subject: Happy Birthday!\\n\\n{message}"
        )
    
    print(f"Birthday email sent to {birthday_person.name}")`,
    tags: ["Pandas", "Email Automation", "SMTP", "CSV", "DateTime"]
  },
  {
    id: 4,
    category: "Basic Python",
    title: "Password Manager with GUI",
    description: "Secure password generator and manager with search functionality using Tkinter",
    code: `from tkinter import *
from tkinter import messagebox
import random
import pyperclip
import json

# Password Generator
def generate_password():
    letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 
               'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 
               'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 
               'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 
               'W', 'X', 'Y', 'Z']
    numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    symbols = ['!', '#', '$', '%', '&', '(', ')', '*', '+']
    
    password_list = (
        [random.choice(letters) for _ in range(random.randint(8, 10))] +
        [random.choice(symbols) for _ in range(random.randint(2, 4))] +
        [random.choice(numbers) for _ in range(random.randint(2, 4))]
    )
    random.shuffle(password_list)
    password = "".join(password_list)
    
    entry_3.delete(0, END)
    entry_3.insert(0, password)
    pyperclip.copy(password)

# Save Password
def save_password():
    webpage = entry_1.get()
    email = entry_2.get()
    password = entry_3.get()
    
    new_details = {webpage: {"email": email, "password": password}}
    
    if webpage and email and password:
        try:
            with open("passwords.json", 'r') as file:
                data = json.load(file)
        except FileNotFoundError:
            with open("passwords.json", 'w') as file:
                json.dump(new_details, file, indent=4)
        else:
            data.update(new_details)
            with open("passwords.json", 'w') as file:
                json.dump(data, file, indent=4)
        finally:
            entry_1.delete(0, END)
            entry_3.delete(0, END)
    else:
        messagebox.showwarning(title="Error", message="Please fill all fields")

# Search Function
def search():
    website = entry_1.get()
    try:
        with open("passwords.json", 'r') as file:
            data = json.load(file)
    except FileNotFoundError:
        messagebox.showinfo(title="Error", message="No data file found")
    else:
        if website in data:
            messagebox.showinfo(
                title=website,
                message=f"Email: {data[website]['email']}\\n"
                        f"Password: {data[website]['password']}"
            )
        else:
            messagebox.showinfo(title="Error", message="No details found")`,
    tags: ["Tkinter", "GUI", "JSON", "Password Security", "Pyperclip"]
  },
  {
    id: 5,
    category: "Basic Python",
    title: "Weather Alert API Integration",
    description: "Get real-time weather data using OpenWeatherMap API",
    code: `import requests

# Weather API parameters
parameter = {
    "lat": 48.573509,  # Passau, Germany latitude
    "lon": 13.463970,  # Passau, Germany longitude
    "appid": "your_api_key_here",
    "units": "metric"
}

# Make API request
response = requests.get(
    "https://api.openweathermap.org/data/2.5/weather",
    params=parameter
)
data = response.json()

# Extract weather information
if response.status_code == 200:
    weather = data["weather"][0]["main"]
    temp = data["main"]["temp"]
    feels_like = data["main"]["feels_like"]
    humidity = data["main"]["humidity"]
    
    print(f"Weather: {weather}")
    print(f"Temperature: {temp}°C")
    print(f"Feels like: {feels_like}°C")
    print(f"Humidity: {humidity}%")
    
    # Check for rain
    if weather == "Rain":
        print("⚠️ Rain Alert! Don't forget your umbrella!")
else:
    print(f"Error: {data.get('message', 'Unknown error')}")`,
    tags: ["API", "Requests", "Weather", "JSON", "OpenWeatherMap"]
  },
  {
    id: 6,
    category: "Basic Python",
    title: "FizzBuzz Implementation",
    description: "Classic FizzBuzz problem with multiple approaches",
    code: `def fizzbuzz_basic(n):
    """
    Print FizzBuzz from 1 to n
    """
    for i in range(1, n + 1):
        if i % 15 == 0:
            print("FizzBuzz")
        elif i % 3 == 0:
            print("Fizz")
        elif i % 5 == 0:
            print("Buzz")
        else:
            print(i)

def fizzbuzz_comprehension(n):
    """
    FizzBuzz using list comprehension
    """
    return [
        'FizzBuzz' if i % 15 == 0
        else 'Fizz' if i % 3 == 0
        else 'Buzz' if i % 5 == 0
        else str(i)
        for i in range(1, n + 1)
    ]

def fizzbuzz_generator(n):
    """
    FizzBuzz as a generator for memory efficiency
    """
    for i in range(1, n + 1):
        if i % 15 == 0:
            yield "FizzBuzz"
        elif i % 3 == 0:
            yield "Fizz"
        elif i % 5 == 0:
            yield "Buzz"
        else:
            yield str(i)

# Usage examples
print("Basic approach:")
fizzbuzz_basic(15)

print("\nList comprehension:")
result = fizzbuzz_comprehension(15)
print(result)

print("\nGenerator approach:")
for value in fizzbuzz_generator(15):
    print(value)`,
    tags: ["Algorithms", "Loops", "Conditionals", "Generators"]
  },
  {
    id: 4,
    category: "Basic Python",
    title: "Palindrome Checker",
    description: "Check if a string is a palindrome with various methods",
    code: `def is_palindrome_simple(text):
    """
    Simple palindrome check
    """
    cleaned = text.lower().replace(' ', '')
    return cleaned == cleaned[::-1]

def is_palindrome_iterative(text):
    """
    Palindrome check using two pointers
    """
    text = text.lower().replace(' ', '')
    left, right = 0, len(text) - 1
    
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    
    return True

def is_palindrome_recursive(text):
    """
    Recursive palindrome check
    """
    text = text.lower().replace(' ', '')
    
    if len(text) <= 1:
        return True
    
    if text[0] != text[-1]:
        return False
    
    return is_palindrome_recursive(text[1:-1])

# Test cases
test_words = ["racecar", "hello", "A man a plan a canal Panama", "python"]

for word in test_words:
    result = is_palindrome_simple(word)
    print(f"{word}: {result}")`,
    tags: ["String Manipulation", "Algorithms", "Recursion"]
  },
  {
    id: 7,
    category: "Data Manipulation",
    title: "Pandas Data Cleaning Pipeline",
    description: "Clean and transform messy datasets using Pandas",
    code: `import pandas as pd
import numpy as np

def clean_dataset(df):
    """
    Comprehensive data cleaning pipeline
    """
    # Create a copy to avoid modifying original
    df_clean = df.copy()
    
    # 1. Handle missing values
    print(f"Missing values before: {df_clean.isnull().sum().sum()}")
    
    # Fill numeric columns with median
    numeric_cols = df_clean.select_dtypes(include=[np.number]).columns
    df_clean[numeric_cols] = df_clean[numeric_cols].fillna(
        df_clean[numeric_cols].median()
    )
    
    # Fill categorical columns with mode
    categorical_cols = df_clean.select_dtypes(include=['object']).columns
    for col in categorical_cols:
        df_clean[col].fillna(df_clean[col].mode()[0], inplace=True)
    
    # 2. Remove duplicates
    print(f"Duplicates before: {df_clean.duplicated().sum()}")
    df_clean = df_clean.drop_duplicates()
    
    # 3. Handle outliers using IQR method
    for col in numeric_cols:
        Q1 = df_clean[col].quantile(0.25)
        Q3 = df_clean[col].quantile(0.75)
        IQR = Q3 - Q1
        lower_bound = Q1 - 1.5 * IQR
        upper_bound = Q3 + 1.5 * IQR
        df_clean[col] = df_clean[col].clip(lower_bound, upper_bound)
    
    # 4. Standardize text columns
    for col in categorical_cols:
        df_clean[col] = df_clean[col].str.strip().str.title()
    
    print(f"\nCleaning complete!")
    print(f"Shape: {df_clean.shape}")
    return df_clean

# Example usage
# df = pd.read_csv('messy_data.csv')
# clean_df = clean_dataset(df)`,
    tags: ["Pandas", "Data Cleaning", "ETL", "Analysis"]
  },
  {
    id: 6,
    category: "Data Manipulation",
    title: "NumPy Array Operations",
    description: "Efficient numerical computations using NumPy",
    code: `import numpy as np

# Array creation and manipulation
def array_operations_demo():
    """
    Demonstrate various NumPy operations
    """
    # Create arrays
    arr1 = np.array([1, 2, 3, 4, 5])
    arr2 = np.arange(10, 60, 10)
    
    print("Array 1:", arr1)
    print("Array 2:", arr2)
    
    # Statistical operations
    print(f"\nMean: {arr2.mean()}")
    print(f"Median: {np.median(arr2)}")
    print(f"Std Dev: {arr2.std()}")
    print(f"Sum: {arr2.sum()}")
    
    # Matrix operations
    matrix_a = np.array([[1, 2], [3, 4]])
    matrix_b = np.array([[5, 6], [7, 8]])
    
    print("\nMatrix multiplication:")
    print(np.dot(matrix_a, matrix_b))
    
    # Reshaping
    arr3 = np.arange(12)
    print("\nOriginal:", arr3)
    print("Reshaped (3x4):")
    print(arr3.reshape(3, 4))
    
    # Boolean indexing
    data = np.array([10, 25, 30, 45, 50, 15])
    print("\nValues > 25:", data[data > 25])
    
    # Broadcasting
    arr4 = np.array([[1, 2, 3], [4, 5, 6]])
    print("\nArray + 10:")
    print(arr4 + 10)

# Network latency analysis example
def analyze_network_latency(latencies):
    """
    Analyze network latency data
    """
    latencies = np.array(latencies)
    
    stats = {
        'mean': np.mean(latencies),
        'median': np.median(latencies),
        'min': np.min(latencies),
        'max': np.max(latencies),
        'std': np.std(latencies),
        'percentile_95': np.percentile(latencies, 95)
    }
    
    return stats

# Example
ping_times = [12.5, 15.3, 11.8, 45.2, 13.1, 14.7, 16.2]
stats = analyze_network_latency(ping_times)
print("\nNetwork Latency Statistics:")
for key, value in stats.items():
    print(f"{key}: {value:.2f}ms")`,
    tags: ["NumPy", "Arrays", "Statistics", "Linear Algebra"]
  },
  {
    id: 7,
    category: "Database Operations",
    title: "PostgreSQL Database Connection",
    description: "Connect to PostgreSQL and perform CRUD operations",
    code: `import psycopg2
from psycopg2 import sql, Error
import os

class DatabaseManager:
    def __init__(self, dbname, user, password, host='localhost', port=5432):
        self.connection_params = {
            'dbname': dbname,
            'user': user,
            'password': password,
            'host': host,
            'port': port
        }
        self.connection = None
        self.cursor = None
    
    def connect(self):
        """Establish database connection"""
        try:
            self.connection = psycopg2.connect(**self.connection_params)
            self.cursor = self.connection.cursor()
            print("Database connection established")
            return True
        except Error as e:
            print(f"Error connecting to database: {e}")
            return False
    
    def create_table(self, table_name):
        """Create a sample table"""
        query = f"""
        CREATE TABLE IF NOT EXISTS {table_name} (
            id SERIAL PRIMARY KEY,
            device_name VARCHAR(100),
            ip_address VARCHAR(15),
            device_type VARCHAR(50),
            status VARCHAR(20),
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
        try:
            self.cursor.execute(query)
            self.connection.commit()
            print(f"Table {table_name} created successfully")
        except Error as e:
            print(f"Error creating table: {e}")
    
    def insert_device(self, device_data):
        """Insert device record"""
        query = """
        INSERT INTO network_devices (device_name, ip_address, device_type, status)
        VALUES (%s, %s, %s, %s)
        RETURNING id;
        """
        try:
            self.cursor.execute(query, device_data)
            self.connection.commit()
            device_id = self.cursor.fetchone()[0]
            print(f"Device inserted with ID: {device_id}")
            return device_id
        except Error as e:
            print(f"Error inserting device: {e}")
            return None
    
    def get_all_devices(self):
        """Retrieve all devices"""
        query = "SELECT * FROM network_devices;"
        try:
            self.cursor.execute(query)
            devices = self.cursor.fetchall()
            return devices
        except Error as e:
            print(f"Error retrieving devices: {e}")
            return []
    
    def close(self):
        """Close database connection"""
        if self.cursor:
            self.cursor.close()
        if self.connection:
            self.connection.close()
        print("Database connection closed")

# Usage example
db = DatabaseManager('network_db', 'admin', 'password123')
if db.connect():
    db.create_table('network_devices')
    db.insert_device(('Router-01', '192.168.1.1', 'Cisco', 'Active'))
    devices = db.get_all_devices()
    print(devices)
    db.close()`,
    tags: ["PostgreSQL", "Database", "CRUD", "SQL"]
  },
  {
    id: 8,
    category: "Database Operations",
    title: "AWS DynamoDB Operations",
    description: "Interact with AWS DynamoDB using boto3",
    code: `import boto3
from boto3.dynamodb.conditions import Key, Attr
from decimal import Decimal
import json

class DynamoDBManager:
    def __init__(self, region_name='us-east-1'):
        self.dynamodb = boto3.resource('dynamodb', region_name=region_name)
        self.client = boto3.client('dynamodb', region_name=region_name)
    
    def create_table(self, table_name):
        """Create DynamoDB table"""
        try:
            table = self.dynamodb.create_table(
                TableName=table_name,
                KeySchema=[
                    {'AttributeName': 'device_id', 'KeyType': 'HASH'},
                    {'AttributeName': 'timestamp', 'KeyType': 'RANGE'}
                ],
                AttributeDefinitions=[
                    {'AttributeName': 'device_id', 'AttributeType': 'S'},
                    {'AttributeName': 'timestamp', 'AttributeType': 'N'}
                ],
                BillingMode='PAY_PER_REQUEST'
            )
            table.wait_until_exists()
            print(f"Table {table_name} created successfully")
            return table
        except Exception as e:
            print(f"Error creating table: {e}")
            return None
    
    def insert_item(self, table_name, item):
        """Insert item into table"""
        table = self.dynamodb.Table(table_name)
        try:
            response = table.put_item(Item=item)
            print("Item inserted successfully")
            return response
        except Exception as e:
            print(f"Error inserting item: {e}")
            return None
    
    def query_items(self, table_name, device_id):
        """Query items by device_id"""
        table = self.dynamodb.Table(table_name)
        try:
            response = table.query(
                KeyConditionExpression=Key('device_id').eq(device_id)
            )
            return response['Items']
        except Exception as e:
            print(f"Error querying items: {e}")
            return []
    
    def scan_with_filter(self, table_name, filter_expression):
        """Scan table with filter"""
        table = self.dynamodb.Table(table_name)
        try:
            response = table.scan(
                FilterExpression=filter_expression
            )
            return response['Items']
        except Exception as e:
            print(f"Error scanning table: {e}")
            return []
    
    def update_item(self, table_name, key, update_expression, values):
        """Update item in table"""
        table = self.dynamodb.Table(table_name)
        try:
            response = table.update_item(
                Key=key,
                UpdateExpression=update_expression,
                ExpressionAttributeValues=values,
                ReturnValues='UPDATED_NEW'
            )
            print("Item updated successfully")
            return response
        except Exception as e:
            print(f"Error updating item: {e}")
            return None

# Usage example
db = DynamoDBManager()

# Insert network device monitoring data
item = {
    'device_id': 'switch-001',
    'timestamp': Decimal('1704067200'),
    'status': 'online',
    'cpu_usage': Decimal('45.2'),
    'memory_usage': Decimal('62.8'),
    'location': 'DataCenter-A'
}

# db.insert_item('network_monitoring', item)
# devices = db.query_items('network_monitoring', 'switch-001')`,
    tags: ["AWS", "DynamoDB", "NoSQL", "Boto3"]
  },
  {
    id: 9,
    category: "Network Automation",
    title: "Ansible: Automated Network Device Backup",
    description: "Backup running configurations from multiple Cisco devices using Ansible",
    code: `---
# backup_network_configs.yml
- name: Backup Network Device Configurations
  hosts: cisco_switches
  gather_facts: no
  connection: network_cli
  
  vars:
    backup_dir: "./backups/{{ inventory_hostname }}"
    timestamp: "{{ lookup('pipe', 'date +%Y%m%d_%H%M%S') }}"
  
  tasks:
    - name: Create backup directory
      file:
        path: "{{ backup_dir }}"
        state: directory
        mode: '0755'
      delegate_to: localhost
    
    - name: Backup running configuration
      cisco.ios.ios_config:
        backup: yes
        backup_options:
          filename: "{{ inventory_hostname }}_{{ timestamp }}.cfg"
          dir_path: "{{ backup_dir }}"
      register: backup_result
    
    - name: Display backup location
      debug:
        msg: "Configuration backed up to {{ backup_result.backup_path }}"
    
    - name: Backup startup configuration
      cisco.ios.ios_command:
        commands:
          - show startup-config
      register: startup_config
    
    - name: Save startup config to file
      copy:
        content: "{{ startup_config.stdout[0] }}"
        dest: "{{ backup_dir }}/{{ inventory_hostname }}_startup_{{ timestamp }}.cfg"
      delegate_to: localhost

# Inventory file (hosts.ini)
# [cisco_switches]
# switch1 ansible_host=192.168.1.10
# switch2 ansible_host=192.168.1.11
# 
# [cisco_switches:vars]
# ansible_network_os=ios
# ansible_user=admin
# ansible_password=cisco123`,
    tags: ["Ansible", "Network Backup", "Cisco IOS", "Configuration Management"]
  },
  {
    id: 10,
    category: "Network Automation",
    title: "Ansible: VLAN Configuration Across Multiple Switches",
    description: "Automate VLAN creation and port assignment on enterprise switches",
    code: `---
# configure_vlans.yml
- name: Configure VLANs on Cisco Switches
  hosts: cisco_switches
  gather_facts: no
  connection: network_cli
  
  vars:
    vlans:
      - { vlan_id: 10, name: "SALES", description: "Sales Department" }
      - { vlan_id: 20, name: "ENGINEERING", description: "Engineering Team" }
      - { vlan_id: 30, name: "MANAGEMENT", description: "Management Network" }
      - { vlan_id: 99, name: "NATIVE_VLAN", description: "Native VLAN" }
    
    trunk_interfaces:
      - GigabitEthernet0/1
      - GigabitEthernet0/2
    
    access_ports:
      - { interface: "GigabitEthernet0/3", vlan: 10 }
      - { interface: "GigabitEthernet0/4", vlan: 20 }
      - { interface: "GigabitEthernet0/5", vlan: 30 }
  
  tasks:
    - name: Create VLANs
      cisco.ios.ios_vlans:
        config:
          - vlan_id: "{{ item.vlan_id }}"
            name: "{{ item.name }}"
        state: merged
      loop: "{{ vlans }}"
    
    - name: Configure trunk ports
      cisco.ios.ios_l2_interfaces:
        config:
          - name: "{{ item }}"
            mode: trunk
            trunk:
              allowed_vlans: "10,20,30,99"
              native_vlan: 99
        state: merged
      loop: "{{ trunk_interfaces }}"
    
    - name: Configure access ports
      cisco.ios.ios_l2_interfaces:
        config:
          - name: "{{ item.interface }}"
            mode: access
            access:
              vlan: "{{ item.vlan }}"
        state: merged
      loop: "{{ access_ports }}"
    
    - name: Verify VLAN configuration
      cisco.ios.ios_command:
        commands:
          - show vlan brief
      register: vlan_output
    
    - name: Display VLAN configuration
      debug:
        var: vlan_output.stdout_lines`,
    tags: ["Ansible", "VLAN", "Network Configuration", "Layer 2"]
  },
  {
    id: 11,
    category: "Network Automation",
    title: "Ansible: Network Device Health Check & Monitoring",
    description: "Automated health checks for routers and switches with alerting",
    code: `---
# network_health_check.yml
- name: Network Device Health Check
  hosts: all_network_devices
  gather_facts: no
  connection: network_cli
  
  vars:
    cpu_threshold: 80
    memory_threshold: 85
    log_file: "./reports/health_check_{{ lookup('pipe', 'date +%Y%m%d') }}.log"
  
  tasks:
    - name: Gather device facts
      cisco.ios.ios_facts:
        gather_subset:
          - hardware
          - interfaces
      register: device_facts
    
    - name: Check CPU utilization
      cisco.ios.ios_command:
        commands:
          - show processes cpu | include CPU
      register: cpu_usage
    
    - name: Check memory utilization
      cisco.ios.ios_command:
        commands:
          - show memory statistics | include Processor
      register: memory_usage
    
    - name: Check interface status
      cisco.ios.ios_command:
        commands:
          - show interfaces status
      register: interface_status
    
    - name: Check for error counters
      cisco.ios.ios_command:
        commands:
          - show interfaces | include error
      register: interface_errors
    
    - name: Parse CPU usage
      set_fact:
        current_cpu: "{{ cpu_usage.stdout[0] | regex_search('([0-9]+)%', '\\\\1') | first }}"
    
    - name: Generate health report
      template:
        src: health_report.j2
        dest: "{{ log_file }}"
      delegate_to: localhost
      vars:
        hostname: "{{ inventory_hostname }}"
        cpu: "{{ current_cpu }}"
        uptime: "{{ device_facts.ansible_facts.ansible_net_uptime }}"
        model: "{{ device_facts.ansible_facts.ansible_net_model }}"
        version: "{{ device_facts.ansible_facts.ansible_net_version }}"
    
    - name: Alert if CPU threshold exceeded
      debug:
        msg: "WARNING: {{ inventory_hostname }} CPU usage is {{ current_cpu }}%"
      when: current_cpu | int > cpu_threshold
    
    - name: Send email alert for critical issues
      mail:
        host: smtp.gmail.com
        port: 587
        username: "network-alerts@company.com"
        password: "{{ email_password }}"
        to: "network-team@company.com"
        subject: "CRITICAL: {{ inventory_hostname }} Health Check Alert"
        body: "Device {{ inventory_hostname }} has high CPU usage: {{ current_cpu }}%"
      delegate_to: localhost
      when: current_cpu | int > cpu_threshold`,
    tags: ["Ansible", "Monitoring", "Health Check", "Network Operations"]
  },
  {
    id: 12,
    category: "Network Automation",
    title: "Ansible: Bulk Interface Configuration & Standards",
    description: "Standardize interface configurations across enterprise network",
    code: `---
# configure_interfaces.yml
- name: Standardize Interface Configurations
  hosts: cisco_switches
  gather_facts: no
  connection: network_cli
  
  vars:
    # Interface naming standard
    interface_descriptions:
      - { interface: "GigabitEthernet0/1", description: "UPLINK_TO_CORE", speed: 1000 }
      - { interface: "GigabitEthernet0/2", description: "TRUNK_TO_ACCESS_SWITCH", speed: 1000 }
      - { interface: "GigabitEthernet0/10", description: "SERVER_PORT", speed: 1000 }
    
    # Security settings
    port_security:
      max_mac_addresses: 2
      violation_mode: restrict
      aging_time: 1440
  
  tasks:
    - name: Configure interface descriptions
      cisco.ios.ios_interfaces:
        config:
          - name: "{{ item.interface }}"
            description: "{{ item.description }}"
            enabled: true
        state: merged
      loop: "{{ interface_descriptions }}"
    
    - name: Configure interface speed and duplex
      cisco.ios.ios_config:
        lines:
          - speed {{ item.speed }}
          - duplex auto
        parents: interface {{ item.interface }}
      loop: "{{ interface_descriptions }}"
    
    - name: Enable port security on access ports
      cisco.ios.ios_config:
        lines:
          - switchport mode access
          - switchport port-security
          - switchport port-security maximum {{ port_security.max_mac_addresses }}
          - switchport port-security violation {{ port_security.violation_mode }}
          - switchport port-security aging time {{ port_security.aging_time }}
          - switchport port-security mac-address sticky
        parents: interface {{ item.interface }}
      loop: "{{ interface_descriptions }}"
      when: "'SERVER' not in item.description"
    
    - name: Configure BPDU Guard on access ports
      cisco.ios.ios_config:
        lines:
          - spanning-tree portfast
          - spanning-tree bpduguard enable
        parents: interface {{ item.interface }}
      loop: "{{ interface_descriptions }}"
      when: "'UPLINK' not in item.description and 'TRUNK' not in item.description"
    
    - name: Disable unused interfaces
      cisco.ios.ios_config:
        lines:
          - shutdown
          - description UNUSED_PORT
        parents: interface {{ item }}
      loop:
        - GigabitEthernet0/20
        - GigabitEthernet0/21
        - GigabitEthernet0/22
    
    - name: Verify interface configuration
      cisco.ios.ios_command:
        commands:
          - show running-config | section interface
      register: interface_config
    
    - name: Save configuration
      cisco.ios.ios_config:
        save_when: always`,
    tags: ["Ansible", "Interface Config", "Port Security", "Best Practices"]
  }
];