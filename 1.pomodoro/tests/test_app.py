import pytest
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_index_route(client):
    """Test that the index route returns the correct template."""
    response = client.get('/')
    assert response.status_code == 200
    assert b'Pomodoro Timer' in response.data  # Check if the title is in the HTML