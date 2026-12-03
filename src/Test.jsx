import {Card, Center, Highlight, Text} from "@chakra-ui/react";

export default function Test() {

    return <Center width={'100%'}>

        <Card.Root colorPalette='cyan' width='70vw' height='80vh' overflow='hidden'>
            <Card.Header>
                <Text textStyle={"xl"}>
                    <Highlight
                        query={["Aditi", "software engineer"]}
                        styles={{px: "0.5", bg: "purple.subtle"}}
                    > Hi, it's Aditi, your favorite software engineer.</Highlight>
                </Text>
            </Card.Header>
        </Card.Root>
       

    </Center>


}