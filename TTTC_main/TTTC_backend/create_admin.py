"""
One-time script to create a Django superuser non-interactively.
Run:  python create_admin.py
Delete this file after use.
"""
import os, sys, django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from apps.accounts.models import User

EMAIL = "admin@tttc.com"
PASSWORD = "Admin@123"

if User.objects.filter(email=EMAIL).exists():
    print(f"⚠️  User '{EMAIL}' already exists.")
else:
    User.objects.create_superuser(email=EMAIL, password=PASSWORD)
    print(f"✅ Superuser created successfully!")
    print(f"   Email:    {EMAIL}")
    print(f"   Password: {PASSWORD}")

print("\n  You can delete this file now:  del create_admin.py")
