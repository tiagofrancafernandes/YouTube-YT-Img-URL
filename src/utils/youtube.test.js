import { describe, expect, it } from 'vitest';
import { buildThumbnailUrl, extractVideoId } from './youtube';

describe('youtube helpers', () => {
    it('extracts an 11 character video id', () => {
        expect(extractVideoId('Zyap3-fvhYo')).toBe('Zyap3-fvhYo');
    });

    it('extracts a video id from a YouTube watch URL', () => {
        expect(extractVideoId('https://www.youtube.com/watch?v=Zyap3-fvhYo')).toBe('Zyap3-fvhYo');
    });

    it('builds the max resolution thumbnail url', () => {
        expect(buildThumbnailUrl('Zyap3-fvhYo')).toBe('https://i.ytimg.com/vi/Zyap3-fvhYo/maxresdefault.jpg');
    });
});
