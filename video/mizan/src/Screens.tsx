// Beats 3 to 6: exact captures of Mizan's partner portal, each state taken by driving the real page.
import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { BASE, Chapters, FAST, Ground, K, Pointer, Rect, SLOW, Shots, Window, WIN, centre, meta, ramp, toVideo } from './kit';

const OFF = { x: 1640, y: 1130 }; // where the pointer comes from and goes back to
const BLANK = toVideo(700, 72); // empty page: a click here closes the menu

// ---------- Beat 3: the screen, section by section ----------
export const SCREENS_LEN = 150;
export const Screens: React.FC = () => {
  const f = useCurrentFrame();
  const order: [keyof typeof meta.homeSecs, number][] = [['title', 12], ['kn', 16], ['chart', 20], ['action', 24]];
  return (
    <Ground>
      <Window>
        <Shots list={[[0, 'home-base']]} />
        {order.map(([k, at]) => {
          const r: Rect = meta.homeSecs[k];
          return (
            <div key={k} style={{ position: 'absolute', left: r.x * K, top: r.y * K, width: r.w * K, height: r.h * K, overflow: 'hidden', opacity: ramp(f, at, BASE), transform: `translateY(${ramp(f, at, BASE, 8 * K, 0)}px)` }}>
              <Img src={staticFile('caps/home.png')} style={{ position: 'absolute', left: -r.x * K, top: -r.y * K, width: WIN.w, height: WIN.h, maxWidth: 'none' }} />
            </div>
          );
        })}
      </Window>
      <Chapters at={2} since={0} />
    </Ground>
  );
};

// ---------- Beat 4: Show the craft, from the View menu ----------
export const CRAFT_LEN = 180;
export const Craft: React.FC = () => {
  const view = centre(meta.addView), craft = centre(meta.craft, 0.5, 0.5);
  return (
    <Ground>
      <Window>
        <Shots list={[[0, 'add'], [26, 'add-view-hover'], [40, 'add-view'], [70, 'add-view-craft-hover'], [84, 'add-view-craft-on', BASE], [118, 'add-craft', BASE]]} />
      </Window>
      <Pointer
        stops={[{ f: 0, ...OFF }, { f: 8, ...OFF }, { f: 26, ...view }, { f: 52, ...view }, { f: 70, ...craft }, { f: 100, ...craft }, { f: 116, ...BLANK }, { f: 124, ...BLANK }, { f: 142, ...OFF }]}
        clicks={[40, 84, 118]}
      />
      <Chapters at={3} since={0} />
    </Ground>
  );
};

// ---------- Beats 5 and 6: dark, then Arabic, from the same View menu ----------
export const MODES_LEN = 330;
const T = { dark: 102, arabic: 166, closed: 200, zoom: 262 };
export const Modes: React.FC = () => {
  const f = useCurrentFrame();
  const dark = ramp(f, T.dark, SLOW);
  const view = centre(meta.view), mode = centre(meta.modeTrig, 0.4), opt = centre(meta.darkOpt, 0.3), ar = centre(meta.arBtn, 0.5, 0.5);
  // The closer look: Arabic key numbers at 1.8 video px per CSS px (the captures are 2x, so still sharp)
  const z = f >= T.zoom ? 1.8 / K : 1;
  const ox = 315, oy = 50; // CSS px at the top left of the closer look
  return (
    <Ground dark={dark}>
      <Window dark={dark}>
        <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: f >= T.zoom ? `scale(${z}) translate(${-ox * K}px, ${-oy * K}px)` : undefined }}>
          <Shots
            list={[
              [0, 'home'], [24, 'home-view-hover'], [36, 'home-view'], [62, 'home-view-mode-hover'], [72, 'home-view-mode-open'],
              [92, 'home-view-mode-dark-hover'], [T.dark, 'home-dark-view', SLOW], [156, 'home-dark-view-ar-hover'],
              [T.arabic, 'home-ar-dark-view', SLOW], [T.closed, 'home-ar-dark', BASE],
            ]}
          />
        </div>
      </Window>
      {f < T.zoom && (
        <Pointer
          stops={[{ f: 0, ...OFF }, { f: 6, ...OFF }, { f: 24, ...view }, { f: 46, ...view }, { f: 62, ...mode }, { f: 80, ...mode }, { f: 92, ...opt }, { f: 140, ...opt }, { f: 156, ...ar }, { f: 180, ...ar }, { f: 196, ...BLANK }, { f: 206, ...BLANK }, { f: 224, ...OFF }]}
          clicks={[36, 72, T.dark, T.arabic, T.closed]}
        />
      )}
      <Chapters at={f < T.arabic ? 4 : 5} since={f < T.arabic ? 0 : T.arabic} dark={dark} />
    </Ground>
  );
};

export { FAST };
