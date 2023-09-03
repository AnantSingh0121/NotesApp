import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  Container,
  HStack,
  Icon,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-br, purple.600, blue.500, teal.300)"
      display="flex"
      justifyContent="center"
      alignItems="center"
      px={4}
    >
      <VStack
        spacing={8}
        bg="whiteAlpha.900" 
        backdropFilter="blur(10px)" 
        p={{ base: 8, md: 12 }}
        borderRadius="2xl" 
        boxShadow="2xl"
        maxW="lg"
        w="100%"
        textAlign="center"
      >
        <VStack spacing={3}>
          <Heading
            as="h1"
            size="2xl"
            bgGradient="linear(to-r, blue.600, purple.600)"
            bgClip="text"
            fontWeight="extrabold"
          >
            Notes App
          </Heading>

          <Text fontSize="lg" color="gray.600" fontWeight="medium">
            Think. Write. Remember. <br />
            Fast, Secure, Always at Hand.
          </Text>
        </VStack>
        <HStack spacing={4} w="100%">
          <Link to="/login" style={{ width: "100%" }}>
            <Button
              w="100%"
              colorScheme="blue"
              size="lg"
              borderRadius="full" 
              _hover={{ transform: "translateY(-2px)", boxShadow: "lg" }} 
            >
              Login
            </Button>
          </Link>

          <Link to="/register" style={{ width: "100%" }}>
            <Button
              w="100%"
              variant="outline"
              colorScheme="blue"
              size="lg"
              borderRadius="full"
              borderWidth="2px"
              _hover={{ bg: "blue.50", transform: "translateY(-2px)" }}
            >
              Sign Up
            </Button>
          </Link>
        </HStack>
      </VStack>
    </Box>
  );
};

export default HomePage;
