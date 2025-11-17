// @vitest-environment jsdom

import React from 'react';
import {render, screen} from '@testing-library/react';
import {findByLabelText, findByRole} from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import App from './App.jsx';
import {expect, test} from 'vitest';

test('displays the correct response on an incorrect answer', async () => {
    render(<App />)
    let cuomo = await screen.findByLabelText('Andrew Cuomo')
    console.log(cuomo)

    //await userEvent.click(screen.findByLabelText('Andrew Cuomo'))
    //await userEvent.click(findByRole('button'))

    expect(getByText(/xD/)).toBe('xD')
})
