import React from 'react';
import {Composition} from 'remotion';
import {StanleyMarie} from './template';
import {VIDEO} from './palette';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StanleyMarie"
        component={StanleyMarie}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
