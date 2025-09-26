namespace media.db;

using cuid from '@sap/cds/common';

entity Media : cuid {
    key ID        : UUID;

        @Core.MediaType         : mediaType
        content   : LargeBinary;

        @Core.IsMediaType       : true
        mediaType : String;

        @Core.ContentDisposition.Filename: FileName
        FileName  : String;
}
