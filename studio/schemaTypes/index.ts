import { configuration } from './configuration';
import { membre } from './membre';
import { technologie } from './technologie';

export const schemaTypes = [configuration, membre, technologie];

/** Types à document unique : pas de création ni de suppression depuis le Studio. */
export const singletonTypes = new Set(['configuration']);
