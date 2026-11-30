from es.search import search, hits
from visualization.query import MATCH_ALL
from media.get_media import get_field_media_data

def test_get_field_media_data(media_mock_corpus, index_media_mock_corpus):
    search_result = search(media_mock_corpus, MATCH_ALL)
    doc_id = hits(search_result)[0]['_id']

    result = get_field_media_data(media_mock_corpus, 'portrait', doc_id, 0)
    assert result == {'path': 'images/hamlet.png'}
