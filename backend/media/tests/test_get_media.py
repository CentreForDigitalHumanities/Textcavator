from django.conf import settings
from addcorpus.models import Corpus
from media.get_media import get_field_media_metadata, get_field_media_path

def test_get_field_media_data(media_mock_corpus, index_media_mock_corpus):
    doc_id = 0
    assert get_field_media_metadata(media_mock_corpus, 'portrait', doc_id, 0) == {'path': 'images/hamlet.png'}
    assert get_field_media_metadata(media_mock_corpus, 'page', doc_id, 0) == {'path': 'pages/page.pdf', 'type': 'application/pdf'}

    doc_id = 1
    assert get_field_media_metadata(media_mock_corpus, 'portrait', doc_id, 0) == {'path': 'images/ghost.png'}

def test_get_field_media_path(media_mock_corpus):
    corpus = Corpus.objects.get(name=media_mock_corpus)
    path = get_field_media_path(corpus, { 'path': 'images/hamlet.png' })
    assert path

