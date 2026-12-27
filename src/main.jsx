// SPDX-FileContributor: GitHub Copilot (AI-generated)

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import game from './reducers/game';
import GameContainer from './containers/GameContainer';

const store = configureStore({ reducer: game });

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <GameContainer />
    </Provider>
);
