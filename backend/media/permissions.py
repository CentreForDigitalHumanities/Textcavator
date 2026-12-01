from rest_framework import permissions
from addcorpus.permissions import corpus_name_from_request
from addcorpus.models import Corpus

class CorpusMediaAPIEnabled(permissions.BasePermission):
    message = 'Legacy media API not supported for this corpus'

    def has_permission(self, request, view) -> bool:
        corpus_name = corpus_name_from_request(request)
        corpus = Corpus.objects.get(name=corpus_name)
        return corpus.configuration.legacy_media_api
