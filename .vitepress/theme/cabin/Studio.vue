<script setup>
import StudioDesk from './studioDesk.vue'
import { useAudio } from './studioAudio.js'

defineProps({ kind: { type: String, required: true } })
const { muted, toggleMute, music, rain, toggleLayer, stations, station, tune, volume, setVolume, error } = useAudio()
</script>

<template>
  <div class="studio">
    <StudioDesk v-if="kind === 'computer'" />
    <div
      v-else
      class="radio"
    >
      <header>茶室音响 <small>调频收音机</small></header>
      <div class="panel">
        <div
          class="speaker"
          aria-hidden="true"
        >
          <span>听松</span>
        </div>
        <div class="controls">
          <div
            class="dial"
            :class="{ on: !muted && volume }"
          >
            <div
              class="readout"
              role="status"
            >
              <b>{{ stations[station].dial }} MHz</b>
              {{ muted || !volume ? '静音' : music ? stations[station].name : rain ? '窗外雨声' : '待机' }}
            </div>
            <div class="scale">
              <i :style="{left: (stations[station].dial - 86) * 5 + '%'}" />
            </div>
            <div class="marks">
              <span
                v-for="n in 6"
                :key="n"
              >{{ 82 + 4 * n }}</span>
            </div>
          </div>
          <div class="buttons">
            <button
              v-for="(item,i) in stations"
              :key="i"
              :aria-pressed="station === i && music"
              @click="tune(i)"
            >
              {{ item.name }}
            </button>
          </div>
          <div class="buttons">
            <button
              :aria-pressed="music"
              @click="toggleLayer('music')"
            >
              <i />音乐
            </button>
            <button
              :aria-pressed="rain"
              @click="toggleLayer('rain')"
            >
              <i />雨声
            </button>
            <button
              class="power"
              @click="toggleMute"
            >
              {{ muted ? '开启声音' : '静音' }}
            </button>
          </div>
          <label>音量 <input
            type="range"
            min="0"
            max="100"
            :value="volume"
            @input="setVolume($event.target.valueAsNumber)"
          > {{ volume }}%</label>
        </div>
      </div>
      <div class="note">
        {{ error || '选台即播放，关上面板后仍可继续听。' }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.studio { animation: power-up 220ms ease-out; }
@keyframes power-up { from { opacity: 0; transform: translateY(10px) scale(.98); } }
@media (prefers-reduced-motion: reduce) { .studio { animation: none; } }
.radio {
  margin: 0 auto; max-width: 800px; padding: 0 clamp(12px, 3vw, 32px) 5px;
  font-family: var(--song); color: var(--xuan); border: 2px solid #34261e; border-radius: 12px;
  background: repeating-linear-gradient(3deg, transparent 0 4px, #2c170f26 5px, transparent 7px 10px), linear-gradient(110deg, #76543d, var(--walnut) 50%, #684935);
  box-shadow: inset 0 2px #a38a6a, inset 0 -6px #37251c, inset 0 0 0 3px #584132;
}
header, label, .buttons, .marks, .readout { display: flex; align-items: center; gap: 12px; }
header { min-height: 68px; font: 24px var(--kai); letter-spacing: .16em; }
header small { font: 13px var(--song); letter-spacing: .15em; color: #decbb0; border-left: 1px solid #d5bc8d80; padding-left: 13px; }
.panel { display: grid; grid-template-columns: 2fr 3fr; background: #35281e; border: 2px solid #35281e; gap: 4px; border-radius: 4px; overflow: hidden; box-shadow: 0 1px #b39777; }
.speaker {
  display: grid; place-items: center;
  background: repeating-linear-gradient(42deg, #e1ca9f73 0 1px, transparent 1px 4px), repeating-linear-gradient(-42deg, #c0a6829e 0 1px, transparent 1px 4px), radial-gradient(circle, #392f26 0 47%, #80654d 50%);
  box-shadow: inset 0 2px 10px #31241d;
}
.speaker span { writing-mode: vertical-rl; font: 26px var(--kai); letter-spacing: .25em; color: #dccda8; border: 1px solid #b69b6b; background: var(--walnut); padding: 13px 6px 7px; box-shadow: 0 2px 5px #271a11; }
.controls { background: linear-gradient(120deg, #eee6d4, #c8b99b); min-width: 0; color: var(--carbon); padding: clamp(12px, 2.5vw, 24px); box-shadow: inset 0 1px #fff9ec, inset 0 -3px #928165; }
.dial { background: linear-gradient(146deg, #414942, #2c3530); color: #e4dcc7; border: 2px solid #4b4236; border-radius: 4px; font-size: 15px; box-shadow: inset 0 3px 6px #19231b, 0 1px #fff5dc; padding: 18px 12px 10px; }
.dial.on { background: radial-gradient(ellipse at center, #466456, #253b33); color: #f9e9c7; text-shadow: 0 0 8px #f4e3ba52; }
.readout, .marks { justify-content: space-between; }
.readout b { font: clamp(16px, 3vw, 23px) Georgia, serif; }
.marks { font: 12px Georgia, serif; gap: 0; }
.scale { position: relative; height: 28px; margin: 14px 6px 4px; background: repeating-linear-gradient(to right, currentColor 0 1px, transparent 1px 4%) left bottom / 100% 42% no-repeat, repeating-linear-gradient(to right, currentColor 0 1px, transparent 1px 20%); border-bottom: 1px solid; }
.scale i { position: absolute; top: -5px; bottom: -3px; width: 3px; background: #d38768; transition: left .3s; }
.buttons { gap: 7px; margin: 20px 0; }
button { font: 600 clamp(13px, 2.4vw, 16px) var(--song); color: inherit; cursor: pointer; min-height: 39px; padding: 8px 0; flex: 1; border-radius: 4px; border: 1px solid #836f55; background: linear-gradient(#f8f2e6, #e1d6bd); box-shadow: 0 3px #887357, inset 0 -1px #cbbe9f; }
button:hover { filter: brightness(1.05); }
button[aria-pressed=true] { transform: translateY(2px); background: var(--pine); color: var(--xuan); box-shadow: 0 1px #493b29, inset 0 2px #24372f; }
button i { display: inline-block; width: 7px; height: 7px; background: #675944; border-radius: 50%; margin-right: 5px; }
button[aria-pressed=true] i { background: #efe7c8; box-shadow: 0 0 5px #e3c999; }
.power { color: #fff9e9; background: var(--seal); box-shadow: 0 3px #623c2d, inset 0 -1px #782f21; }
.power:active { transform: translateY(2px); box-shadow: 0 1px #40291e, inset 0 2px #743522; }
input:focus-visible, button:focus-visible { outline: 2px solid var(--carbon); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .scale i { transition: none; } }
input { flex: 1; min-width: 0; height: 32px; accent-color: var(--pine); cursor: pointer; }
label { font-size: 15px; font-variant-numeric: tabular-nums; }
.note { text-align: center; padding: 16px 0; font-size: 14px; }
@media(max-width: 610px) {
  .panel { grid-template-columns: 1fr; }
  .speaker { height: 80px; }
  .speaker span { font-size: 21px; writing-mode: horizontal-tb; padding: 5px 8px 5px 13px; }
  header { font-size: 20px; letter-spacing: .1em; }
  header small { font-size: 12px; }
}
</style>
