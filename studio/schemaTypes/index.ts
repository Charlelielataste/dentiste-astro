import { configuration } from './configuration';
import { member } from './member';
import { technology } from './technology';

export const schemaTypes = [configuration, member, technology];

/** Single-document types: no creation or deletion from the Studio. */
export const singletonTypes = new Set(['configuration']);
