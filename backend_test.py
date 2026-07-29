#!/usr/bin/env python3
"""
Backend API Test Suite for RunThat
Tests all /api endpoints against the external URL
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BASE_URL = "https://billing-made-simple.preview.emergentagent.com/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def log_test(name, passed, details=""):
    status = f"{Colors.GREEN}✓ PASS{Colors.END}" if passed else f"{Colors.RED}✗ FAIL{Colors.END}"
    print(f"{status} | {name}")
    if details:
        print(f"       {details}")
    return passed

def test_root_endpoint():
    """Test GET /api/"""
    try:
        resp = requests.get(f"{BASE_URL}/", timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            "message" in data and
            "version" in data
        )
        
        details = f"Status: {resp.status_code}, Response: {json.dumps(data)}"
        return log_test("GET /api/ - Root endpoint", passed, details)
    except Exception as e:
        return log_test("GET /api/ - Root endpoint", False, f"Error: {str(e)}")

def test_health_endpoint():
    """Test GET /api/health"""
    try:
        resp = requests.get(f"{BASE_URL}/health", timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            data.get("status") == "ok" and
            data.get("db") == "connected"
        )
        
        details = f"Status: {resp.status_code}, Response: {json.dumps(data)}"
        return log_test("GET /api/health - Health check", passed, details)
    except Exception as e:
        return log_test("GET /api/health - Health check", False, f"Error: {str(e)}")

def test_lead_creation():
    """Test POST /api/leads with valid data"""
    try:
        payload = {
            "email": f"test-{datetime.now().timestamp()}@example.com",
            "plan": "pro",
            "source": "test"
        }
        resp = requests.post(f"{BASE_URL}/leads", json=payload, timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            "id" in data and
            "created_at" in data and
            data.get("email") == payload["email"] and
            data.get("plan") == payload["plan"] and
            data.get("source") == payload["source"] and
            "_id" not in data  # No Mongo ObjectId leak
        )
        
        details = f"Status: {resp.status_code}, Created lead with id: {data.get('id')}"
        return log_test("POST /api/leads - Create lead", passed, details), data
    except Exception as e:
        return log_test("POST /api/leads - Create lead", False, f"Error: {str(e)}"), None

def test_lead_list(expected_email=None):
    """Test GET /api/leads"""
    try:
        resp = requests.get(f"{BASE_URL}/leads", timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            isinstance(data, list)
        )
        
        # Check if expected email is in the list
        if expected_email and passed:
            found = any(lead.get("email") == expected_email for lead in data)
            passed = passed and found
            details = f"Status: {resp.status_code}, Found {len(data)} leads, Expected email found: {found}"
        else:
            details = f"Status: {resp.status_code}, Found {len(data)} leads"
        
        # Check for _id leak
        if passed and data:
            has_id_leak = any("_id" in lead for lead in data)
            if has_id_leak:
                passed = False
                details += " | ERROR: _id field leaked in response"
        
        return log_test("GET /api/leads - List leads", passed, details)
    except Exception as e:
        return log_test("GET /api/leads - List leads", False, f"Error: {str(e)}")

def test_lead_invalid_email():
    """Test POST /api/leads with invalid email"""
    try:
        payload = {
            "email": "not-an-email",
            "plan": "pro",
            "source": "test"
        }
        resp = requests.post(f"{BASE_URL}/leads", json=payload, timeout=10)
        
        passed = resp.status_code == 422  # Validation error
        
        details = f"Status: {resp.status_code} (expected 422 for invalid email)"
        return log_test("POST /api/leads - Invalid email validation", passed, details)
    except Exception as e:
        return log_test("POST /api/leads - Invalid email validation", False, f"Error: {str(e)}")

def test_newsletter_subscribe():
    """Test POST /api/newsletter"""
    try:
        email = f"news-{datetime.now().timestamp()}@example.com"
        payload = {"email": email}
        
        # First subscription
        resp1 = requests.post(f"{BASE_URL}/newsletter", json=payload, timeout=10)
        data1 = resp1.json()
        
        passed1 = (
            resp1.status_code == 200 and
            "id" in data1 and
            "created_at" in data1 and
            data1.get("email") == email and
            "_id" not in data1
        )
        
        if not passed1:
            return log_test("POST /api/newsletter - Subscribe", False, f"First subscription failed: {resp1.status_code}")
        
        # Second subscription with same email (idempotency test)
        resp2 = requests.post(f"{BASE_URL}/newsletter", json=payload, timeout=10)
        data2 = resp2.json()
        
        passed2 = (
            resp2.status_code == 200 and
            data2.get("id") == data1.get("id") and  # Same ID
            data2.get("email") == email
        )
        
        details = f"First: {data1.get('id')}, Second: {data2.get('id')}, Idempotent: {data1.get('id') == data2.get('id')}"
        return log_test("POST /api/newsletter - Idempotency", passed1 and passed2, details)
    except Exception as e:
        return log_test("POST /api/newsletter - Subscribe", False, f"Error: {str(e)}")

def test_newsletter_list():
    """Test GET /api/newsletter"""
    try:
        resp = requests.get(f"{BASE_URL}/newsletter", timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            isinstance(data, list)
        )
        
        # Check for _id leak
        if passed and data:
            has_id_leak = any("_id" in sub for sub in data)
            if has_id_leak:
                passed = False
                details = f"Status: {resp.status_code}, Found {len(data)} subscribers | ERROR: _id field leaked"
            else:
                details = f"Status: {resp.status_code}, Found {len(data)} subscribers"
        else:
            details = f"Status: {resp.status_code}, Found {len(data)} subscribers"
        
        return log_test("GET /api/newsletter - List subscribers", passed, details)
    except Exception as e:
        return log_test("GET /api/newsletter - List subscribers", False, f"Error: {str(e)}")

def test_contact_creation():
    """Test POST /api/contact"""
    try:
        payload = {
            "name": "Ada Lovelace",
            "email": f"ada-{datetime.now().timestamp()}@example.com",
            "company": "Acme Corp",
            "message": "I would like to discuss enterprise pricing"
        }
        resp = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            "id" in data and
            "created_at" in data and
            data.get("name") == payload["name"] and
            data.get("email") == payload["email"] and
            data.get("company") == payload["company"] and
            data.get("message") == payload["message"] and
            "_id" not in data
        )
        
        details = f"Status: {resp.status_code}, Created contact with id: {data.get('id')}"
        return log_test("POST /api/contact - Create contact", passed, details)
    except Exception as e:
        return log_test("POST /api/contact - Create contact", False, f"Error: {str(e)}")

def test_content_endpoint(endpoint, expected_count, name):
    """Generic test for content GET endpoints"""
    try:
        resp = requests.get(f"{BASE_URL}/{endpoint}", timeout=10)
        data = resp.json()
        
        passed = (
            resp.status_code == 200 and
            isinstance(data, list) and
            len(data) == expected_count
        )
        
        # Check if sorted by 'order' ascending
        if passed and data:
            orders = [item.get("order") for item in data if "order" in item]
            is_sorted = orders == sorted(orders)
            if not is_sorted:
                passed = False
                details = f"Status: {resp.status_code}, Count: {len(data)}/{expected_count} | ERROR: Not sorted by 'order'"
            else:
                # Check for _id leak
                has_id_leak = any("_id" in item for item in data)
                if has_id_leak:
                    passed = False
                    details = f"Status: {resp.status_code}, Count: {len(data)}/{expected_count} | ERROR: _id field leaked"
                else:
                    details = f"Status: {resp.status_code}, Count: {len(data)}/{expected_count}, Sorted: ✓"
        else:
            details = f"Status: {resp.status_code}, Count: {len(data)}/{expected_count}"
        
        return log_test(f"GET /api/{endpoint} - {name}", passed, details)
    except Exception as e:
        return log_test(f"GET /api/{endpoint} - {name}", False, f"Error: {str(e)}")

def main():
    print(f"\n{Colors.BLUE}{'='*70}{Colors.END}")
    print(f"{Colors.BLUE}RunThat Backend API Test Suite{Colors.END}")
    print(f"{Colors.BLUE}Testing against: {BASE_URL}{Colors.END}")
    print(f"{Colors.BLUE}{'='*70}{Colors.END}\n")
    
    results = []
    
    # Test 1: Root endpoint
    print(f"\n{Colors.YELLOW}[1] Testing Root & Health Endpoints{Colors.END}")
    results.append(test_root_endpoint())
    results.append(test_health_endpoint())
    
    # Test 2: Lead capture
    print(f"\n{Colors.YELLOW}[2] Testing Lead Capture{Colors.END}")
    lead_passed, lead_data = test_lead_creation()
    results.append(lead_passed)
    if lead_data:
        results.append(test_lead_list(lead_data.get("email")))
    else:
        results.append(test_lead_list())
    results.append(test_lead_invalid_email())
    
    # Test 3: Newsletter
    print(f"\n{Colors.YELLOW}[3] Testing Newsletter Subscription{Colors.END}")
    results.append(test_newsletter_subscribe())
    results.append(test_newsletter_list())
    
    # Test 4: Contact
    print(f"\n{Colors.YELLOW}[4] Testing Contact Form{Colors.END}")
    results.append(test_contact_creation())
    
    # Test 5: Content endpoints
    print(f"\n{Colors.YELLOW}[5] Testing Content Endpoints (Seeded Data){Colors.END}")
    results.append(test_content_endpoint("testimonials", 6, "Testimonials"))
    results.append(test_content_endpoint("case-studies", 6, "Case Studies"))
    results.append(test_content_endpoint("blog-posts", 6, "Blog Posts"))
    results.append(test_content_endpoint("pricing", 3, "Pricing Tiers"))
    results.append(test_content_endpoint("faqs", 6, "FAQs"))
    results.append(test_content_endpoint("stats", 4, "Stats"))
    
    # Summary
    print(f"\n{Colors.BLUE}{'='*70}{Colors.END}")
    passed_count = sum(results)
    total_count = len(results)
    pass_rate = (passed_count / total_count * 100) if total_count > 0 else 0
    
    if passed_count == total_count:
        print(f"{Colors.GREEN}✓ ALL TESTS PASSED ({passed_count}/{total_count}){Colors.END}")
        print(f"{Colors.BLUE}{'='*70}{Colors.END}\n")
        return 0
    else:
        print(f"{Colors.RED}✗ SOME TESTS FAILED ({passed_count}/{total_count} passed, {total_count - passed_count} failed){Colors.END}")
        print(f"{Colors.BLUE}{'='*70}{Colors.END}\n")
        return 1

if __name__ == "__main__":
    sys.exit(main())
