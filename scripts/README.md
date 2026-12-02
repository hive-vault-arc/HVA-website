# Export maintenance scripts

## Case studies

Edit `content/case-studies.json` to update a study’s title, description, status, screenshots, figures, links, or testimonial. The build supplies the existing English and French listings, detail layouts, homepage feature, and rotating gallery with data from that file. Framer markup and its responsive layouts are retained. Run `node scripts/prepare_export.cjs` to refresh and validate the checked-in static preview.

Keep implementation counts labeled as system scope. Use HVA-reported results only when the result is documented in the published case record. Identify demos and reconstructed workflows in the status field. Only display testimonials with a source document.

To review updates from the previous site, run `python scripts/import_live_cases.py` (Pillow required). It writes a candidate snapshot to `content/case-studies.import.json`. The candidate images stay in `content/case-studies-import/`. Compare the snapshot with the approved records before copying changes into the source file and approved images into `public/assets/images/case-studies/`. The current public site and deployment are unaffected by the import.
