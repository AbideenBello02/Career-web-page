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
    category: "Network Automation",
    title: "Network Device Configuration Backup",
    description: "Automates SSH connection to network devices and backs up running configurations",
    code: `import paramiko
import datetime
import os

def backup_device_config(host, username, password, device_type):
    """
    Connect to network device via SSH and backup configuration
    """
    try:
        # Create SSH client
        client = paramiko.SSHClient()
        client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        
        # Connect to device
        client.connect(host, username=username, password=password)
        
        # Execute show running-config command
        if device_type == 'cisco':
            stdin, stdout, stderr = client.exec_command('show running-config')
        elif device_type == 'juniper':
            stdin, stdout, stderr = client.exec_command('show configuration')
        
        config = stdout.read().decode()
        
        # Save to file with timestamp
        timestamp = datetime.datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"backup_{host}_{timestamp}.txt"
        
        with open(filename, 'w') as f:
            f.write(config)
        
        print(f"Backup saved: {filename}")
        client.close()
        return True
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return False

# Usage
backup_device_config('192.168.1.1', 'admin', 'password', 'cisco')`,
    tags: ["SSH", "Paramiko", "Network", "Automation"]
  },
  {
    id: 2,
    category: "Network Automation",
    title: "VLAN Configuration Script",
    description: "Automated VLAN creation and port assignment across multiple switches",
    code: `from netmiko import ConnectHandler

def configure_vlans(device_ip, username, password, vlan_config):
    """
    Configure VLANs on Cisco switch
    vlan_config: dict with VLAN ID and name
    """
    device = {
        'device_type': 'cisco_ios',
        'ip': device_ip,
        'username': username,
        'password': password,
    }
    
    try:
        # Connect to device
        connection = ConnectHandler(**device)
        connection.enable()
        
        # Configure VLANs
        commands = []
        for vlan_id, vlan_name in vlan_config.items():
            commands.extend([
                f'vlan {vlan_id}',
                f'name {vlan_name}',
                'exit'
            ])
        
        output = connection.send_config_set(commands)
        connection.save_config()
        
        print(f"VLANs configured successfully on {device_ip}")
        print(output)
        
        connection.disconnect()
        return True
        
    except Exception as e:
        print(f"Configuration failed: {str(e)}")
        return False

# Example usage
vlan_data = {
    10: 'SALES',
    20: 'ENGINEERING',
    30: 'MANAGEMENT',
    99: 'NATIVE_VLAN'
}

configure_vlans('192.168.1.10', 'admin', 'cisco123', vlan_data)`,
    tags: ["Netmiko", "VLAN", "Switch", "Configuration"]
  },
  {
    id: 3,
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
    id: 5,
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
  }
];