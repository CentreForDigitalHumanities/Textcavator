from rest_framework import status
from es.search import search, hits
from visualization.query import MATCH_ALL

example_document = {
    'fieldValues': {
        'character': 'HAMLET',
        'lines': 'Whither wilt thou lead me? Speak, I\'ll go no further.',
        'portrait': {'path': 'images/hamlet.png'}
    }
}

expected_url = f'/api/get_media?corpus=media-mock-corpus&image_path=images%2Fhamlet.png'

def test_media_corpus_content(media_mock_corpus, index_media_mock_corpus):
    result = search(media_mock_corpus, MATCH_ALL)
    assert hits(result)[0]['_source']['portrait'] == {'path': 'images/hamlet.png'}


def test_legacy_media_views(client, media_mock_corpus, admin_client):
    response = admin_client.post(
        '/api/request_media',
        {'corpus': media_mock_corpus, 'document': example_document},
        content_type='application/json'
    )
    assert status.is_success(response.status_code)
    url = response.data['media'][0]
    assert url == expected_url

    response = client.get(url)
    assert status.is_success(response.status_code)
    assert response.as_attachment == True
    assert response.filename == 'hamlet.png'


def test_media_field_view(media_mock_corpus, index_media_mock_corpus, admin_client):
    image_response = admin_client.get(
        f'/api/media_field/{media_mock_corpus}/0/portrait/0/'
    )
    assert status.is_success(image_response.status_code)
    assert image_response.as_attachment == True
    assert image_response.headers['Content-Type'] == 'image/png'
    assert image_response.filename == 'hamlet.png'


    pdf_response = admin_client.get(
        f'/api/media_field/{media_mock_corpus}/0/page/0/'
    )
    assert status.is_success(pdf_response.status_code)
    assert pdf_response.as_attachment == True
    assert pdf_response.headers['Content-Type'] == 'application/pdf'
    assert pdf_response.filename == 'page.pdf'
