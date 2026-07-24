import pytest

#Test 1: Εγγραφη χρήστη(Register)
def test_register_user(client):
    response = client.post(
        "/auth/register",
        json={
            "username": "teststudent",
            "email": "student@test.com",
            "password": "password123",
            "role": "student"
        }
    )
    assert response.status_code in [200, 201]
    data = response.json()
    assert data ["email"] == "student@test.com"

#Test 2: Login χρήστη & Token
def test_login_user(client):
    #Δημιουργία χρ΄στη
    client.post(
        "/auth/register",
        json={
            "username": "teststudent",
            "email": "student@test.com",
            "password": "password123",
            "role": "student"
        }
    )

    #Login
    response = client.post(
        "/auth/login",
        data={
            "username": "student@test.com",
            "password": "password123"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data 
    assert data["token_type"] == "bearer"

#Test 3:Pagination FIltering στα Lessons
def test_get_lessons_with_filtering(client):
    response = client.get("/lessons/?limit=5&skip=0&difficulty=Beginner")
    assert response.status_code == 200
    assert isinstance(response.json(), list)