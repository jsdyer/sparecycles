# Spare Cycles

[Open Spare Cycles](https://coolcode.ca/sparecycles/) · [Compare two pulsars](https://coolcode.ca/sparecycles/#compare=j2007,j2039) · [See the SETI follow-up](https://coolcode.ca/sparecycles/#story=seti)

<!-- coolcode:guide -->
Compare two neutron stars found with volunteer computing. PSR J2007+2722 spins about 41 times a second and PSR J2039−5617 about 377 times. Scrub through a tenth of a second to see how quickly their rotation counts diverge.

Explore the dated project results and open the research behind each one. An event selected for follow-up, a model and a confirmed discovery have different meanings. The records describe whole research projects. They cannot attribute a discovery to any particular computer.
<!-- /coolcode:guide -->

## Sources and method

[Research data](web/results.json) records the date of each announcement, publication or preprint. The evidence links point to the Albert Einstein Institute, the University of California at Berkeley, relevant arXiv preprints and the MilkyWay@home paper. Counts come from different surveys, sometimes with overlapping coverage. The 2018 study appears for two separate stars.

Only records with a positive numeric `spin` in rotations per second appear on the clock. The displayed inputs are rounded. Turns equal spin times elapsed milliseconds divided by 1,000. The needle uses the fractional part of the result. Playback stretches the 100 ms interval into a 15-second demonstration at 1/150 actual speed. No signal data is being replayed. For a separate survey see [Star Listen](https://coolcode.ca/starlisten/).

## Expand or customize

Edit `web/results.json` and add a record with a stable unique id, the fields shown by the nearest comparable entry, an ISO date and a primary HTTPS source. Change the two default ids in `pair` to adjust the starting comparison. Filters and menus read all records. For a new release, preserve the old edition in Git, update the edition field, visible dates and examples, and reconcile the coverage assertions in `tests/test_edition.py`. This is a hand-reviewed reference with no scheduled refresh.

No searches or calculator entries are uploaded. Only the selected public ids are reflected in page fragments. The shared CoolCode navigation, visit counter and issue link use the site template. Opening an external reference contacts the publisher.

Using Python 3.12+ and Node 24+, run the following commands from the root.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Preview at http://localhost:8000/. The test-only Playwright setup uses `python3 -m pip install -r tests/browser-requirements.txt`, `python3 -m playwright install chromium` and `python3 tests/browser_smoke.py`. Set CHROMIUM_PATH to use an installed browser. The browser test provides a local stand-in for the shared site asset. The application needs no API key. Reviewed changes to main build and publish through GitHub Pages after the tests pass.
