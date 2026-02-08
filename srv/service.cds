using {cap_mail as my} from '../db/schema.cds';

@path: '/capMailService'
service capMailService {
    @open
    type object {};

    /* Send Data Email */
    action sendDataMail( data: object) returns object;
}

// annotate capMailService with @requires : [    'authenticated-user'];
