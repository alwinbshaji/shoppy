from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def status_check(request):
    return Response({
        "status":"working..",
        "message":"backend connection succesful"
    })