from django.conf import settings
from addcorpus.models import Corpus
from es.search import search, hits
from visualization.query import MATCH_ALL
from media.get_media import get_field_media_metadata, get_field_media_path

def test_get_field_media_data(media_mock_corpus, index_media_mock_corpus):
    search_result = search(media_mock_corpus, MATCH_ALL)
    doc_id = hits(search_result)[0]['_id']

    result = get_field_media_metadata(media_mock_corpus, 'portrait', doc_id, 0)
    assert result == {'path': 'images/hamlet.png'}


def test_get_field_media_path(media_mock_corpus):
    corpus = Corpus.objects.get(name=media_mock_corpus)
    path = get_field_media_path(corpus, { 'path': 'images/hamlet.png' })
    assert path

