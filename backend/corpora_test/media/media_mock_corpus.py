import os

from addcorpus.python_corpora.corpus import FieldDefinition
from addcorpus.es_mappings import media_attachment_mapping, keyword_mapping
from textcavator_readers.extract import CSV, Pass, Constant, Order
from corpora_test.basic.corpus import ExampleCorpus
from media.media_url import media_url

here = os.path.abspath(os.path.dirname(__file__))

def image_path(character: str):
    if character == 'HAMLET':
        return 'images/hamlet.png'
    else:
        return 'images/ghost.png'



class MediaMockCorpus(ExampleCorpus):
    '''
    Test corpus that includes image attachments to documents.
    '''

    data_directory = os.path.join(here, 'source_data')
    scan_image_type = 'image/png'
    citation_page = None
    license_page = None
    description_page = None
    allow_image_download = True

    fields = [
        *ExampleCorpus.fields,
        FieldDefinition(
            name='id',
            display_name='ID',
            es_mapping=keyword_mapping(),
            hidden=True,
            extractor=Order(),
        ),
        FieldDefinition(
            name='portrait',
            display_name='Portrait',
            es_mapping=media_attachment_mapping(),
            display_type='media',
            extractor=Pass(
                    CSV(
                    'character',
                    transform=image_path,
                ),
                transform=lambda path: {'path': path}
            )
        ),
        FieldDefinition(
            name='page',
            display_name='Page',
            es_mapping=media_attachment_mapping(),
            display_type='media',
            extractor=Constant(
                {'path': 'pages/page.pdf', 'type': 'application/pdf'}
            )
        ),
    ]

    def request_media(self, document, corpus_name):
        field_values = document['fieldValues']
        path = field_values['portrait']['path']
        image_urls = [media_url(corpus_name, path)]
        return {'media': image_urls }

