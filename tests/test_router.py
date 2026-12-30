"""Tests for the `unslop` router CLI: component routing, skill routing,
and the prompt-shaper fallback for vague queries.

Imports the repo-root `unslop` script directly (no install needed).
"""

import importlib.machinery
import importlib.util
import subprocess
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parent
UNSL0P = HERE.parent / "unslop"

_loader = importlib.machinery.SourceFileLoader("unslop_cli", str(UNSL0P))
_spec = importlib.util.spec_from_loader("unslop_cli", _loader)
unslop = importlib.util.module_from_spec(_spec)
_loader.exec_module(unslop)


def run_cli(*args):
    return subprocess.run(
        [sys.executable, str(UNSL0P), *args],
        capture_output=True, text=True, timeout=60,
    )


# --- scoring: skill queries route to skills ---


def test_skill_query_routes_to_prompt_shaper():
    matches = unslop.find_skill_matches("help me write a better brief", top=3)
    assert matches[0][0]["name"] == "prompt-shaper"
    assert matches[0][1] > 0


def test_design_query_routes_to_design_intel():
    matches = unslop.find_skill_matches("critique my design typography and color palette", top=3)
    assert matches[0][0]["name"] == "design-intel"


def test_component_query_routes_to_router_skill():
    matches = unslop.find_skill_matches("which component should I use for my site", top=3)
    assert matches[0][0]["name"] == "unslop-router"


def test_logo_query_routes_to_community_logo_design():
    matches = unslop.find_skill_matches("design a logo for my startup", top=3)
    assert matches[0][0]["name"] == "community-logo-design"
    assert matches[0][1] > 0


def test_illustration_query_routes_to_community_annotated_illustrations():
    matches = unslop.find_skill_matches("draw a hand-drawn diagram of my system architecture", top=3)
    assert matches[0][0]["name"] == "community-annotated-illustrations"
    assert matches[0][1] > 0


def test_motion_query_routes_to_community_emilkowalski_motion():
    matches = unslop.find_skill_matches("animate this button with smooth web motion", top=3)
    assert matches[0][0]["name"] == "community-emilkowalski-motion"
    assert matches[0][1] > 0


def test_taste_query_routes_to_community_taste():
    matches = unslop.find_skill_matches("taste skill avoid ai slop aesthetic", top=3)
    assert matches[0][0]["name"] == "community-taste"
    assert matches[0][1] > 0


def test_impeccable_query_routes_to_community_impeccable():
    matches = unslop.find_skill_matches("impeccable polish my frontend design", top=3)
    assert matches[0][0]["name"] == "community-impeccable"
    assert matches[0][1] > 0


def test_gsap_query_routes_to_community_gsap_motion():
    matches = unslop.find_skill_matches("gsap scrolltrigger reveal animation", top=3)
    assert matches[0][0]["name"] == "community-gsap-motion"
    assert matches[0][1] > 0


def test_glass_query_routes_to_community_glassmorphism():
    matches = unslop.find_skill_matches("glassmorphism frosted card", top=3)
    assert matches[0][0]["name"] == "community-glassmorphism"
    assert matches[0][1] > 0


def test_palette_query_routes_to_community_design_database():
    matches = unslop.find_skill_matches("color palette for dark fintech dashboard", top=3)
    assert matches[0][0]["name"] == "community-design-database"
    assert matches[0][1] > 0


def test_bento_query_routes_to_community_bento():
    matches = unslop.find_skill_matches("bento grid layout", top=3)
    assert matches[0][0]["name"] == "community-bento"
    assert matches[0][1] > 0


def test_animejs_query_routes_to_community_animejs():
    matches = unslop.find_skill_matches("animate an SVG in plain HTML without React", top=3)
    assert matches[0][0]["name"] == "community-animejs"
    assert matches[0][1] > 0


def test_kokonutui_query_routes_to_community_kokonutui():
    matches = unslop.find_skill_matches("AI chat tool approval card", top=3)
    assert matches[0][0]["name"] == "community-kokonutui"
    assert matches[0][1] > 0


def test_bklit_candlestick_query_routes_to_community_bklit():
    matches = unslop.find_skill_matches("dashboard candlestick chart", top=3)
    assert matches[0][0]["name"] == "community-bklit"
    assert matches[0][1] > 0


def test_bklit_line_chart_query_routes_to_community_bklit():
    matches = unslop.find_skill_matches("line chart for a dashboard", top=3)
    assert matches[0][0]["name"] == "community-bklit"
    assert matches[0][1] > 0


# --- scoring: component queries still rank components first ---


def test_pricing_query_ranks_pricing_first():
    matches = unslop.find_matches("pricing section for a coffee brand", top=3)
    assert matches[0][0]["name"] == "pricing"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_hero_query_ranks_hero_first():
    matches = unslop.find_matches("hero for my landing page", top=3)
    assert matches[0][0]["name"] == "hero"


def test_faq_query_ranks_faq_first():
    matches = unslop.find_matches("frequently asked questions help section", top=3)
    assert matches[0][0]["name"] == "faq"


def test_changelog_query_ranks_changelog_first():
    matches = unslop.find_matches("release notes changelog for my product", top=3)
    assert matches[0][0]["name"] == "changelog"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_comparison_query_ranks_vstable_first():
    matches = unslop.find_matches("comparison table us vs them for my landing page", top=3)
    assert matches[0][0]["name"] == "vs-table"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_howitworks_query_ranks_recipe_first():
    matches = unslop.find_matches("how it works section with three steps for my landing page", top=3)
    assert matches[0][0]["name"] == "recipe"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_stats_query_ranks_scoreboard_first():
    matches = unslop.find_matches("stats band with big numbers for my landing page", top=3)
    assert matches[0][0]["name"] == "stats-band"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_commandpalette_query_ranks_switchboard_first():
    matches = unslop.find_matches("command palette cmdk quick actions menu for my app", top=3)
    assert matches[0][0]["name"] == "command-palette"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_logocloud_query_ranks_gallerywall_first():
    matches = unslop.find_matches("logo cloud trusted by companies for my landing page", top=3)
    assert matches[0][0]["name"] == "logo-cloud"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_jobs_query_ranks_classifieds_first():
    matches = unslop.find_matches("jobs board careers page with open roles and salary ranges", top=3)
    assert matches[0][0]["name"] == "jobs-board"


def test_errorpage_query_ranks_deadletter_first():
    matches = unslop.find_matches("404 page not found error page for my site", top=3)
    assert matches[0][0]["name"] == "error-page"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_newsletter_query_ranks_telegram_first():
    matches = unslop.find_matches("newsletter signup section for my weekly email list", top=3)
    assert matches[0][0]["name"] == "newsletter"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_cookie_query_ranks_cloakroom_first():
    matches = unslop.find_matches("cookie consent banner for GDPR with accept and reject options", top=3)
    assert matches[0][0]["name"] == "cookie-consent"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_onboarding_query_ranks_preflight_first():
    matches = unslop.find_matches("onboarding checklist for new users with setup steps", top=3)
    assert matches[0][0]["name"] == "onboarding-checklist"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_roadmap_query_ranks_departures_first():
    matches = unslop.find_matches("product roadmap section showing what's coming next now next later", top=3)
    assert matches[0][0]["name"] == "roadmap"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_team_query_ranks_playbill_first():
    matches = unslop.find_matches("meet the team section showing the people behind the product", top=3)
    assert matches[0][0]["name"] == "team"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_status_page_query_ranks_weather_report_first():
    matches = unslop.find_matches("status page showing uptime and service health for my product", top=3)
    assert matches[0][0]["name"] == "status-page"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_blog_index_query_ranks_card_catalog_first():
    matches = unslop.find_matches("blog index listing my articles with topics and reading time", top=3)
    assert matches[0][0]["name"] == "blog-index"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_invoice_query_ranks_the_check_first():
    matches = unslop.find_matches("invoice receipt page showing what I was charged with line items", top=3)
    assert matches[0][0]["name"] == "invoice"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_announcement_query_ranks_towncrier_first():
    matches = unslop.find_matches("announcement bar notice at the top of my site for a sale", top=3)
    assert matches[0][0]["name"] == "announcement-bar"


def test_signup_query_ranks_guest_book_first():
    matches = unslop.find_matches("sign up form to create an account for my app", top=3)
    assert matches[0][0]["name"] == "signup"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_checkout_query_ranks_the_till_first():
    matches = unslop.find_matches("checkout form to pay for my order with a card", top=3)
    assert matches[0][0]["name"] == "checkout"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_docs_query_ranks_the_field_manual_first():
    matches = unslop.find_matches("documentation page for my api with sidebar contents and code examples", top=3)
    assert matches[0][0]["name"] == "docs-page"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_tracking_query_ranks_the_waybill_first():
    matches = unslop.find_matches("order tracking page showing where my package is and when it arrives", top=3)
    assert matches[0][0]["name"] == "order-tracking"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_gallery_query_ranks_contact_sheet_first():
    matches = unslop.find_matches("photo gallery for my portfolio with captions and a lightbox", top=3)
    assert matches[0][0]["name"] == "gallery"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_booking_query_ranks_appointment_book_first():
    matches = unslop.find_matches("book an appointment for a haircut with available time slots", top=3)
    assert matches[0][0]["name"] == "booking"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_search_results_query_ranks_card_catalog_first():
    matches = unslop.find_matches("search results page for my site showing matching pages with filters", top=3)
    assert matches[0][0]["name"] == "search-results"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_case_study_query_ranks_case_file_first():
    matches = unslop.find_matches("case study page showing a client success story with results and metrics", top=3)
    assert matches[0][0]["name"] == "case-study"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_event_page_query_ranks_invitation_first():
    matches = unslop.find_matches("event page with date time venue and RSVP", top=3)
    assert matches[0][0]["name"] == "event-page"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_waitlist_query_ranks_ticketwindow_first():
    matches = unslop.find_matches("waitlist signup early access join the waitlist for my launch", top=3)
    assert matches[0][0]["name"] == "waitlist"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_settings_query_ranks_fuse_box_first():
    matches = unslop.find_matches("settings page with toggles for notification preferences and a danger zone", top=3)
    assert matches[0][0]["name"] == "settings"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_notifications_query_ranks_pigeonholes_first():
    matches = unslop.find_matches("notification inbox with unread mentions and mark all read", top=3)
    assert matches[0][0]["name"] == "notifications"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_file_upload_query_ranks_parcel_counter_first():
    matches = unslop.find_matches("file upload dropzone with drag and drop and size limits", top=3)
    assert matches[0][0]["name"] == "file-upload"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


def test_billing_query_ranks_rent_book_first():
    matches = unslop.find_matches("billing settings page to manage subscription, cancel, renewal date and next charge", top=3)
    assert matches[0][0]["name"] == "billing"
    assert matches[0][1] >= unslop.CONFIDENCE_FLOOR


# --- prompt-shaper trigger: vague queries don't guess a component ---


def test_vague_query_scores_below_floor():
    matches = unslop.find_matches("make me something cool", top=3)
    assert matches[0][1] < unslop.CONFIDENCE_FLOOR


def test_skill_dominates_weak_component_match():
    # "help" weakly matches faq, but the skill score crushes it — skills win.
    c = unslop.find_matches("help me write a better brief", top=3)
    s = unslop.find_skill_matches("help me write a better brief", top=3)
    assert s[0][1] > c[0][1]
    assert s[0][1] >= unslop.CONFIDENCE_FLOOR


def test_skill_query_routes_to_skills_not_components():
    r = run_cli("find", "help me write a better brief")
    assert r.returncode == 0
    assert "Prompt Shaper" in r.stdout
    assert "Menu Pricing" not in r.stdout
    assert "Footnotes FAQ" not in r.stdout


def test_vague_find_suggests_shaper():
    r = run_cli("find", "make me something cool")
    assert r.returncode == 0
    assert "too vague" in r.stdout
    assert "skills/prompt-shaper/SKILL.md" in r.stdout


def test_confident_find_still_lists_components():
    r = run_cli("find", "pricing section for a coffee brand")
    assert r.returncode == 0
    assert "Menu Pricing" in r.stdout
    assert "too vague" not in r.stdout


# --- skill subcommand ---


def test_skill_list_lists_all_skills():
    r = run_cli("skill", "--list")
    assert r.returncode == 0
    for name in ("unslop-router", "design-intel", "prompt-shaper", "community-logo-design",
                 "community-annotated-illustrations", "community-emilkowalski-motion",
                 "community-impeccable", "community-taste", "community-gsap-motion",
                 "community-motion-design", "community-motion-dev", "community-awwwards-ui",
                 "community-ilm-aesthetics", "community-liquid-glass", "community-ckw-design",
                 "community-magic-ui", "community-component-discovery",
                 "community-appllama-mobile", "community-design-database",
                 "community-glassmorphism", "community-bento", "community-gradient",
                 "community-animejs", "community-kokonutui", "community-bklit"):
        assert name in r.stdout


def test_skill_search_ranks_prompt_shaper():
    r = run_cli("skill", "sharpen my prompt")
    assert r.returncode == 0
    assert "Prompt Shaper" in r.stdout


def test_referral_query_ranks_letter_of_introduction_first():
    matches = unslop.find_matches("referral program page to invite friends with a referral link and rewards for both sides", top=3)
    assert matches[0][0]["name"] == "referral"


def test_data_table_query_ranks_manifest_first():
    matches = unslop.find_matches("data table of records with sorting, filters, row selection and csv export", top=3)
    assert matches[0][0]["name"] == "data-table"


def test_empty_state_query_ranks_empty_shelf_first():
    matches = unslop.find_matches("empty state for a new workspace with nothing here yet and one action to create the first item", top=3)
    assert matches[0][0]["name"] == "empty-state"


def test_comments_query_ranks_letters_to_editor_first():
    matches = unslop.find_matches("comment section with threaded replies and moderation for blog readers", top=3)
    assert matches[0][0]["name"] == "comments"
