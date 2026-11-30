from es.search import search, hits


def get_field_media_data(corpus_name: str, field_name: str, doc_id: str, index: int):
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
