from addcorpus.models import Corpus
from es.search import search, hits
from api.utils import find_media_file


def get_field_media_metadata(corpus_name: str, field_name: str, doc_id: str, index: int):
    doc = get_document_by_id(corpus_name, doc_id)
    if doc:
        value = doc['_source'].get(field_name)
        if not value:
            return
        if isinstance(value, list):
            if 0 <= index <= len(value):
                return value[index]
        if isinstance(value, dict) and index == 0:
            return value


def get_document_by_id(corpus_name: str, doc_id):
    query = {
        'query': {'term': {'_id': doc_id}},
        'size': 1,
    }
    result = search(corpus_name, query)
    if docs := hits(result):
        return docs[0]


def get_field_media_mimetype(corpus: Corpus, metadata: dict):
    default_mimetype = corpus.configuration.scan_image_type
    return metadata.get('type', default_mimetype)


def get_field_media_path(corpus: Corpus, metadata: dict):
    if not metadata.get('path'):
        return
    if not corpus.configuration.data_directory:
        return

    directory = corpus.configuration.data_directory
    mimetype = get_field_media_mimetype(corpus, metadata)

    if not mimetype:
        return

    return find_media_file(directory, metadata['path'], mimetype)

