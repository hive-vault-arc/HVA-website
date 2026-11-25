# Export maintenance scripts

Run from this project using Python. responsive_images.py requires Pillow.
Audit before applying changes and verify a preview before release.


## Published case studies

The checked-in snapshot in `public/assets/case-studies.json` comes from the public English collection at https://hivevaultarc.com/case-studies. Screenshots and logos are resized WebP files stored locally; the website does not fetch the production site at runtime.

To explicitly refresh the snapshot (Python + Pillow required):

1. `python scripts/import_live_cases.py`
2. `python scripts/render_case_studies.py`
3. `npm run build:gallery`
4. `npm run build`

The renderer updates the content adapter for the existing Framer case cards and detail templates, plus the project gallery data. It does not create or replace section layouts. Keep demonstration status, testimonial attribution, and metric evidence labels with the associated records. Imports do not publish or modify the source website.
