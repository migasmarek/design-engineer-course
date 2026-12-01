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

### Friday

## Weekly review

1. What I built:
2. What I understood for the first time:
3. What I still cannot explain:
4. One bug and its real cause:
5. Biggest risk for next week:
