using media.db as db from '../db/Media';
service MediaService {
    entity Media as projection on db.Media;
}