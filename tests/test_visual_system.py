import unittest
from pathlib import Path
from tools.render_live_metrics import PAPER, CARD, INK, MUTED, FAINT, ACCENT, SAGE, BLUE, PLUM
import xml.etree.ElementTree as ET
from tools.render_live_metrics import (
    draw_hero, draw_capability_map, draw_engineering_loop,
    draw_evidence_board, draw_dashboard, get_snapshot,
)

class EditorialVisualTests(unittest.TestCase):
    def test_profile_motion_is_optional_and_reproducible(self):
        hero = draw_hero()
        self.assertIn("prefers-reduced-motion: no-preference", hero)
        self.assertIn("@keyframes", hero)
        self.assertIn("#243FDB", hero)
        self.assertIn("#FFEB64", hero)
        self.assertEqual(hero, (Path(__file__).resolve().parents[1] / "assets/profile-hero.svg").read_text(encoding="utf-8"))

    def test_all_standalone_svgs_parse(self):
        fixture = get_snapshot([], now=__import__("datetime").datetime(2026, 11, 23, tzinfo=__import__("datetime").timezone.utc))
        for maker in (draw_hero, draw_capability_map, draw_engineering_loop, draw_evidence_board):
            with self.subTest(maker=maker.__name__):
                image = maker()
                ET.fromstring(image)
                self.assertTrue(image.startswith("<svg "))
                self.assertIn('viewBox=', image)
                self.assertNotIn("<script", image)
                self.assertNotIn('href="http://', image)
                self.assertNotIn('href="https://', image)
                self.assertNotIn("#050b19", image)
        ET.fromstring(draw_dashboard(fixture))

    def test_capability_map_contains_real_project_edges(self):
        image = draw_capability_map()
        self.assertIn("C535 ", image)
        for name in ("CardCraft", "Zhixu", "WiFiScope", "MigrationWitness", "Cost Analyzer", "ReproShift"):
            self.assertIn(name, image)

    def test_escaping_of_untrusted_language(self):
        fixture = get_snapshot([
            {"private": False, "fork": False, "name": "x",
             "owner": {"login": "KaiserIIII"},
             "language": '<img src="x" onerror="bad">',
             "created_at": "2026-11-01T00:00:00Z",
             "pushed_at": "2026-11-01T00:00:00Z"}
        ], now=__import__("datetime").datetime(2026, 11, 23, tzinfo=__import__("datetime").timezone.utc))
        svg = draw_dashboard(fixture)
        ET.fromstring(svg)
        self.assertIn("&lt;img", svg)
        self.assertNotIn("<img ", svg)

    def test_shared_primary_palette(self):
        css=(Path(__file__).resolve().parents[1]/"experience/styles.css").read_text(encoding="utf8")
        for token,value in {"paper":PAPER,"card":CARD,"ink":INK,"muted":MUTED,"line":FAINT,"terra":ACCENT,"sage":SAGE,"blue":BLUE,"violet":PLUM}.items():
            self.assertIn("--"+token+":"+value, css)
    def test_selected_cards_have_consistent_contract(self):
        root=Path(__file__).resolve().parents[1]
        html=(root/"experience/index.html").read_text(encoding="utf8")
        readme=(root/"README.md").read_text(encoding="utf8")
        for id in ("videosave","cardcraft","zhixu","cost","wifiscope","langbot","migrationwitness"):
            self.assertEqual(html.count('data-project-card="'+id+'"'),1)
            self.assertIn('data-feature-proof="'+id+'"',html)
            self.assertIn('data-feature-note="'+id+'"',html)
            self.assertIn('?case='+id,readme)
        self.assertEqual(html.count('data-project-card='),7)
        self.assertEqual(html.count('class="project-shot"'),3)
        for path in ("videosave/blob/v1.3.3/docs/screenshots/console-desktop.png","zhixu/blob/main/docs/images/workflow.jpg","construction-cost-analyzer/blob/main/docs/images/workspace.jpg"):
            self.assertIn(path,html)
            self.assertIn(path,readme)
        self.assertIn("assets/profile-hero.svg",readme)
        self.assertIn("prefers-reduced-motion: no-preference",readme)
        self.assertIn("assets/workbench.gif",readme)
        self.assertIn("paper-crane",draw_hero())
        for name in ("VideoSave","LangBot Pipeline"):
            self.assertIn(name,draw_capability_map())
            self.assertIn(name,draw_evidence_board())

    def test_profile_is_source_generated(self):
        for image in (draw_hero(), draw_capability_map(), draw_engineering_loop()):
            self.assertIn("#F4F7FF", image)
            self.assertIn("#E74B26", image)

if __name__ == "__main__":
    unittest.main()
