"use client";

import { useCallback, useEffect, useRef } from "react";

/** 流す速さ。本文のおよそ1行分(24px)を1秒かけて送る */
const PIXELS_PER_SECOND = 24;

/** 描画が止まっていた(タブが裏に回っていた等)あとに、その間の分を一気に送らないための上限 */
const MAX_FRAME_MS = 100;

/**
 * はみ出した中身を、下端まで一定の速さでゆっくり送る。
 * 返り値の ref を、スクロールする要素に付けて使う。
 */
export const useAutoScroll = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const frameRef = useRef<number | undefined>(undefined);

  const stop = useCallback(() => {
    if (frameRef.current !== undefined) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = undefined;
    }
  }, []);

  const start = useCallback(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const getBottom = () => element.scrollHeight - element.clientHeight;

    // 下端は小数の端数でぴったり一致しないことがあるので、1px の余裕を見る
    if (element.scrollTop >= getBottom() - 1) {
      element.scrollTop = 0;
    }

    // 1フレームで送る量は 1px に満たず、scrollTop は丸められることがあるので、位置は別に持つ
    let position = element.scrollTop;
    let previousTime: number | undefined;

    const step = (time: number) => {
      // カードを裏返すと要素ごと作り直されるので、外れた要素は送り続けない
      if (!element.isConnected) {
        frameRef.current = undefined;
        return;
      }

      // 途中でホイールやスクロールバーで動かされたら、その位置から続ける
      if (Math.abs(element.scrollTop - position) > 2) {
        position = element.scrollTop;
      }

      const elapsed = Math.min(time - (previousTime ?? time), MAX_FRAME_MS);
      previousTime = time;
      position = Math.min(
        position + (PIXELS_PER_SECOND * elapsed) / 1000,
        getBottom(),
      );
      element.scrollTop = position;

      frameRef.current =
        position < getBottom() ? requestAnimationFrame(step) : undefined;
    };

    frameRef.current = requestAnimationFrame(step);
  }, []);

  /** 動いていれば止め、止まっていれば続きから送る。下端にいれば先頭から送り直す */
  const toggle = useCallback(() => {
    if (frameRef.current !== undefined) {
      stop();
    } else {
      start();
    }
  }, [start, stop]);

  const reset = useCallback(() => {
    stop();
    if (ref.current) {
      ref.current.scrollTop = 0;
    }
  }, [stop]);

  useEffect(() => stop, [stop]);

  return { ref, toggle, reset };
};
