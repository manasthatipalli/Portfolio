from pathlib import Path

from django.test import SimpleTestCase


class PortfolioTests(SimpleTestCase):
    def test_home(self):
        page = self.client.get("/")
        self.assertTemplateUsed(page, "index.html")
        self.assertContains(page, "<article>", count=3)
        self.assertNotContains(page, "{{")
        self.assertEqual(self.client.get("/index.html").content, page.content)
        self.assertEqual(self.client.post("/").status_code, 405)

    def test_assets(self):
        for path in [Path("app.js"), Path("profile_photo.webp"), *Path("certificates").iterdir()]:
            with self.subTest(path=path):
                response = self.client.get("/" + path.as_posix())
                self.assertEqual(response.status_code, 200)
                self.assertEqual(b"".join(response.streaming_content), path.read_bytes())

    def test_private_paths(self):
        for path in ["/settings.py", "/projects.json", "/certificates/missing.pdf", "/.env"]:
            self.assertEqual(self.client.get(path).status_code, 404)
