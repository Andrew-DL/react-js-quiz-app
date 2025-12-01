/**
* @vitest-environment jsdom
*/

import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import {getByText, findByLabelText, findByRole} from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import Quiz from './Quiz.jsx';
import {expect, test, beforeEach} from 'vitest';

beforeEach(async () => {
    let {unmount} = await render(<Quiz />);

    console.log(unmount);

    return async () => {
        await unmount();
    }
})

test('displays the correct response on an incorrect answer', async () => {
    let cuomo = screen.getByLabelText('Andrew Cuomo');
    fireEvent.click(cuomo);
    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText(/Try/)).toHaveTextContent('Try again, idiot.');
})

test('displays the correct response on a correct answer', async () => {
    let mamdani = screen.getByLabelText('Zohran Mamdani');
    fireEvent.click(mamdani);
    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText(/Nicely/)).toHaveTextContent('Nicely done!!');
})

test('shuffles the order of selectable answers when a question is loaded', async () => {
    let answers = screen.getAllByTestId('answers')
    console.log(answers[1], '-------------xD------------')

    expect(answers[1]).not.toHaveTextContent('Curtis Sliwa');
})
