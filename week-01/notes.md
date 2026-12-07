# Week 1 notes

## Check yourself

### Monday

1. Where does the counter's number live? - when createCounter is called it creates an environment. so E1 for a, E2 for b. when we run a = createCounter(), inside that environment E1 count is set to 1 and it returns the inner function. That inner function is ten called each time we run a(). When it runs, the inner (returned) function knows it lives inside E1, so it can reach out to the count and increment it.
2. Why does b not see the count of a? - because each call of createCounter creates its own environment so that way they have refer to their own separate environment.
3. What breaks if you move the count variable outside createCounter? - in that case it would be located in the global environment.
   that means the count would be shared between all instances of createCounter. So that way it would output 1,2,3.

What is closure? Every function in JS is a closure. A closure is a function that remembers its outer variables and can access them.

### Tuesday

### Wednesday

### Thursday

Q:Why is this union safer than an object with status: string and an optional comment?
A: Because this way we can make sure no "undefined" can be produced as a result of our script. This type of discriminated union makes sure that the code allows to use only the types we want to be used.
The union is safer because it rejects misspelled statuses, rejects combinations of data that should not exist, and knows exactly which fields are there once you check status.

### Friday

## Weekly review

1. What I built:
2. What I understood for the first time:
3. What I still cannot explain:
4. One bug and its real cause:
5. Biggest risk for next week:
