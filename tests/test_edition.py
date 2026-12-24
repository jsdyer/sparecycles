import json, unittest, datetime
from pathlib import Path
from urllib.parse import urlsplit

class TestRecords(unittest.TestCase):
    def test_sources(self):
        d=json.loads(Path('web/results.json').read_text())
        cutoff=datetime.date.fromisoformat(d['edition'])
        rows=d['records']+d.get('attachments',[])
        self.assertEqual(len({r['id'] for r in rows}),len(rows))
        for r in rows:
            url=urlsplit(r['source'])
            self.assertEqual(url.scheme,'https')
            self.assertTrue(url.hostname and not url.username)
            self.assertLessEqual(datetime.date.fromisoformat(r['date']),cutoff)
        for value in d['pair']:
            self.assertIn(value,{r['id'] for r in d['records']})
        self.assertEqual(len(d['records']),15)
        self.assertEqual(len([r for r in rows if r.get('spin')]),5)
        self.assertEqual(len({r['project'] for r in rows}),4)
