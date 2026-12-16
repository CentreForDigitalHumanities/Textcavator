# Document media

You can add media (file) attachments to each document in a corpus. Currently, Textcavator supports common image formats and PDF files. Media files can be included in the data directory of the corpus or fetched from a remote URL.

We are currently transitioning to a new API for media attachments, which should be used for all new corpora. The legacy API is still supported for old corpora.

## Attaching files (new API)

Files can be attached by creating a "media field". This field must:

- Use the mapping type defined in `addcorpus.es_mappings.media_attachment_mapping`
- Use the display type `'media'`

Media attachments do not support text search, filtering, visualisations or CSV downloads, so make sure those options are disabled.

The contents of the field must be a JSON object, or an array of objects for multiple files. See [media.schema.json](../backend/addcorpus/schemas/media.schema.json) for a specification of the format. Attachments must have a location (`path` or `url`) and a MIME type. A default MIME type can be specified in `scan_image_type` on the corpus configuration. This can be overridden per file by specifying `type`.

Database-only corpora can include media attachments this way, but the option is not (yet) supported in the custom corpus form. (If it becomes supported, it will likely only support URL-based attachments.)

## Attaching files (legacy API)

The legacy API is only supported for Python corpora. To add attachments, the corpus class must:

- Specify the `scan_image_type` attribute (the MIME type of all files).
- Set the `legacy_media_api` attribute to `True`.
- Implement the method `request_media()` (see docstring in [addcorpus.python_corpora.corpus](../backend/addcorpus/python_corpora/corpus.py)).

Corpora can optionally implement `get_media()` to use custom logic for retrieving the file.

## File preprocessing

If media files are stored locally, Python corpora can implement preprocessing logic (e.g. for file conversion).

For this, the corpus must implement:

- `resolve_media_path(doc, corpus_name)`: receives the document source value stored in Elasticsearch and the name of the corpus. Returns a list of file paths to process.
- `process_scan(path)`: receives a file path.

After indexing the corpus, preprocessing can be done with:

```bash
python manage.py process_scans mycorpus
```
