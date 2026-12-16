from django.urls import path
from media.views import *

urlpatterns = [
    path('get_media', GetMediaLegacyView.as_view(), name='get-media'),
    path('request_media', MediaMetadataView.as_view()),
    path('media_field/<str:corpus>/<str:doc_id>/<str:field>/<int:index>/', GetMediaFieldView.as_view()),
]
