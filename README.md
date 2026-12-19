# Thatipalli Manas | Data Analytics & Machine Learning

[Visit the portfolio](https://thatipalli-manas-portfolio.vercel.app/)

Explore projects in waste sorting, fracture healing prediction and digital forensics. The site includes interactive project summaries, virtual experience, hackathon work and certificates.

## Run locally

Use Python 3.12 in a virtual environment. From the repository root run

```sh
python -m pip install -r requirements.txt
python manage.py check
python manage.py test
python manage.py runserver
```

Open [localhost:8000](http://localhost:8000/).

## How it works

Django routes requests through `urls.py`. The home view reads project data from `projects.json` and renders the cards in `index.html`. Keep their order aligned with the interactive previews in `app.js`. The portrait and certificate files are public assets.

The site has no database, logins or sessions. It uses a temporary key per process unless DJANGO_SECRET_KEY is set. Configure a stable secret in the deployment environment before adding signed data or sessions.

## Deployment

Vercel automatically deploys pushes to `main`. The Python function runs Django through `wsgi.py`. Vercel serves JavaScript, the portrait and certificates directly. The linked applications are deployed separately.
