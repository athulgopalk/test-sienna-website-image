#!/usr/bin/env python3
"""
Specific Backend API Testing for Sienna Leily Spa & Beauty Salon
Testing the exact scenarios mentioned in the review request
"""

import requests
import json

BASE_URL = "https://salon-backend-api.preview.emergentagent.com"

def test_specific_scenarios():
    """Test the exact scenarios from the review request"""
    print("Testing exact scenarios from review request...")
    print("=" * 60)
    
    # Test 1: GET /api
    print("1. Testing GET /api")
    try:
        response = requests.get(f"{BASE_URL}/api")
        print(f"   Status: {response.status_code}")
        data = response.json()
        print(f"   Response: {json.dumps(data, indent=2)}")
        print(f"   ✅ Expected 200, got {response.status_code}" if response.status_code == 200 else f"   ❌ Expected 200, got {response.status_code}")
        print(f"   ✅ Contains status: ok" if data.get('status') == 'ok' else f"   ❌ Missing status: ok")
        print()
    except Exception as e:
        print(f"   ❌ Error: {e}")
        print()
    
    # Test scenarios for POST /api/chat
    chat_scenarios = [
        {
            "name": "English service query",
            "payload": {"messages": [{"role": "user", "content": "What massage services do you offer?"}], "language": "en"}
        },
        {
            "name": "Arabic query",
            "payload": {"messages": [{"role": "user", "content": "ما خدمات التدليك لديكم؟"}], "language": "ar"}
        },
        {
            "name": "Pricing query", 
            "payload": {"messages": [{"role": "user", "content": "What are your prices?"}], "language": "en"}
        },
        {
            "name": "Booking query",
            "payload": {"messages": [{"role": "user", "content": "I want to book an appointment"}], "language": "en"}
        },
        {
            "name": "Human redirect",
            "payload": {"messages": [{"role": "user", "content": "I want to speak to someone"}], "language": "en"}
        }
    ]
    
    for i, scenario in enumerate(chat_scenarios, 2):
        print(f"{i}. Testing {scenario['name']}")
        try:
            response = requests.post(
                f"{BASE_URL}/api/chat",
                json=scenario['payload'],
                headers={"Content-Type": "application/json"}
            )
            
            print(f"   Status: {response.status_code}")
            print(f"   ✅ Expected 200, got {response.status_code}" if response.status_code == 200 else f"   ❌ Expected 200, got {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print(f"   Response contains message: {'✅ Yes' if 'message' in data else '❌ No'}")
                
                # Special checks
                if scenario['name'] == "Arabic query":
                    message = data.get('message', '')
                    has_arabic = any('\u0600' <= char <= '\u06FF' for char in message)
                    print(f"   Arabic response: {'✅ Yes' if has_arabic else '❌ No'}")
                    print(f"   Sample: {message[:50]}..." if message else "   No message")
                
                elif scenario['name'] == "Human redirect":
                    trigger = data.get('triggerWhatsApp', False)
                    print(f"   triggerWhatsApp: {'✅ true' if trigger else '❌ not true'}")
                
                print(f"   Message preview: {data.get('message', '')[:100]}...")
            else:
                print(f"   Response: {response.text}")
                
        except Exception as e:
            print(f"   ❌ Error: {e}")
        print()

if __name__ == "__main__":
    test_specific_scenarios()