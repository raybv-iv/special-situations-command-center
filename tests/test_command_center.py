import json, pathlib, re


def test_html_jsonld_and_guardrails():
    html = (pathlib.Path(__file__).resolve().parents[1] / "public/index.html").read_text(encoding="utf-8")
    assert "S.C. Code Ann. § 30-2-50" in html
    assert "17 CFR § 240.13e-4(h)(5)" in html
    assert "https://github.com/raybv-iv" in html
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    assert m is not None
    data = json.loads(m.group(1))
    assert data["@type"] == "WebApplication"
    assert data["author"]["name"] == "RBVIV Systems"
