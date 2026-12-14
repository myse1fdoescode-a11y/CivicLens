## Error handling
    - initially created HttpError helper class for:
        - message
        - and status
        
    - changed error method to a 'createAppError' helper function which takes parameters:
        - code (for messages only available to admin or server side and logs)
        - message (used for http responses)
        - status (for http code)
        - and name (for the log to classify errors)
