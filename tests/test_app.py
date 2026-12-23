
import unittest
from pathlib import Path

class AmazonCloneTests(unittest.TestCase):

    def test_homepage_exists(self):
        self.assertTrue(Path("index.html").exists())

    def test_css_exists(self):
        self.assertTrue(
            Path("assets/css/style.css").exists()
        )

    def test_javascript_exists(self):
        self.assertTrue(
            Path("assets/js/script.js").exists()
        )

    def test_homepage_content(self):
        content = Path("index.html").read_text()

        self.assertIn(
            "Welcome to Amazon Clone",
            content
        )

    def test_cart_functionality(self):
        content = Path("assets/js/script.js").read_text()

        self.assertIn("function addToCart", content)
        self.assertIn("function showCart", content)

    def test_search_functionality(self):
        content = Path("assets/js/script.js").read_text()

        self.assertIn("function searchProducts", content)


if __name__ == "__main__":
    unittest.main()
