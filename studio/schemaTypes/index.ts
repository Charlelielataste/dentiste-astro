import { advice } from './advice';
import { articleText } from './articleText';
import { closure } from './closure';
import { configuration } from './configuration';
import { member } from './member';
import { noticeBanner, noticePopup } from './notice';
import { richText } from './richText';
import { technology } from './technology';
import { specialty } from './specialty';

export const schemaTypes = [configuration, member, specialty, technology, advice, richText, articleText, noticeBanner, noticePopup, closure];

/** Single-document types: no creation or deletion from the Studio. */
export const singletonTypes = new Set(['configuration']);
