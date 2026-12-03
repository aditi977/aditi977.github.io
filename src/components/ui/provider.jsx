'use client'

import {ChakraProvider, createSystem, defaultConfig} from '@chakra-ui/react'
import {ColorModeProvider} from './color-mode'

const system = createSystem(defaultConfig, {
    theme: {
        tokens: {
            fonts: {
                heading: {value: `'Figtree', sans-serif`},
                body: {value: `'Figtree', sans-serif`},
            },
            colors: {primary: {value: 'blue.500'}}

        },
    },
})

export function Provider(props) {
    return (
        <ChakraProvider value={system}>
            <ColorModeProvider {...props} />
        </ChakraProvider>
    )
}
