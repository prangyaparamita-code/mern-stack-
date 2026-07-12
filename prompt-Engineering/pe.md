Prompt Engineering:-
----------------------
Prompt Engineering is the practice of designing and refining the instruction(called prompts) given to an AI model to get better,more accurate and more useful output.In PE ,LLM plays an important role.

LLM:-
--------
-LLM stands for Large Language Model.
-It is an AI model trained on massive amount of text data to->
         1.Understand Language
         2.Predict the next word in a sentence.
         3.Generate meaningful response.
        EX:-Google Keyboard,chat GPT
   * Role of it in Prompt Engineering:
    -PROMPT ENGINEERING->How to talk
    -LLM->who you are talking to
    -LLM helps us to->
      1.Read our prompt.
      2.Interpret our intent.
      3.Generate a good response based on our prompt.

Module-1::-Introduction to LLM and prompting Basics(Descriminative AI & Generative AI)
---------------------------------------------------------------------------------------
   * Descriminative AI:-
    -it is a AI technique that helps us to classify the data.
    EX:-Email - spam & not spam
       -Face ID (face recognition)
       -Netflix recommendation etc..
   * Generative AI:-
    -In generative AI ,it not only classify the data but also generate some new data through AI.
    EX:--Chat GPT(text generation/image)
        -MidJourney(image generation)
        -Github copilot(code generation)


Evolution of RNN,LSTM & Transformer:-
----------------------------------------
  * RNN(Recurrent Neural Network):-
    -An RNN is a type of neural network designed to process sequential data like text,speech and time series etc..
    -It process the data step by step.
    -It remember previous information using hidden state in RNN.
    - previous information -> RNN -> New information
    EX: sentenece-"I love AI"
        RNN reads it- "I" -> then "love" -> then "AI"
        (Like keeping memory of previous word)
    -Disadvantages:- it cann't remember a long sentence because of short memory.
                   -struggle with reading long sentence.

  * LSTM(Long Short Term Memory):-
    -It is an improved version of RNN.
    -LSTM Works:-
       -LSTM uses some gates to control info.
            . forget gate: removes the useless data.
            . input gate: adds new data/info.
            . output gate: decides whats the output.
    -Basically it acts like a "smart memory system".
    -Advantages:-
            . it solve RNN's problem.
            . works well for  language translation, speech recognition, Time-series prediction.

  * Transformer:-
    -Transformer is a modern AI architecture that power LLM's(like chatgpt).
    -How it works:-
            . uses self-attention mechanism.(it allows to understand context of our prompts, relation betwwn words in a sequence)
            . looks at all the words at once ,not step by step.
    -EX: sentence- "the animal didn't cross the road because it was tired."
                  -in the above example ,the transformer understands "it" refers to animal using attention mechanism.
    -Advantages:-
            . Handle long context very well.
            . Faster(processing is very first).
            . Give more accurate o/p than RNN/LSTM.

* DIFFERENCE::-
  FEATURE             RNN            LSTM             TRANSFORMER
  data processing     sequential     sequential       parallel
  memory              short          long             very long
  speed               slow           slow             fast
  performance         basic          better           best

Prompt Engineering:-
-----------------------
-By the help of transformer we can do the prompt engineering in a better way.
      . Long Context:- Transformer helps to memorize the long context given in the prompt.(it works on parallel data processing)
      . Contextual Understanding:- we can put same word in different form then transformer also understand that word properly.
         EX:-Bank(River Bank,Financial bank)
-AI don't read our words,it reads tokens.
-We cann't take 1 token as a 1 word ,although "unbelievable" word can segrigate to different token.
   . EX: word-"playing"- play + ing
            "transformation" - trans + form + ation
   . it takes as tokens because like AI didn't understand word directly so we can segrigate different token to form prefix(re-, un-, mis-) and suffix(-ing, -ation, -ed).So that AI can recreate some words by recognizing it properly.
-Token:-
    AI TOOLS         Approx token Limit
    ---------        --------------------
    chatgpt           ~128,000 to ~256,000 token(depending on version)
    Gemini            ~1,000,000 to ~2,000,000 tokens
    Claude            ~200,000 tokens(standard) upto ~1,000,000 token(enterprize)
    perplexity        ~128,000 to ~200,000 tokens

CONTEXT WINDOW OF DIFFERENT LLM:-
-----------------------------------
1.chatgpt:-Excellent for long discussion,essays,emails,summerization within it's ~128k to ~256k tokens.
2.Gemini:-processing multiple books,large size docs at once,large codebase analysis in one snapshot,complex project tasks across long charts etc..
3.Claude:-It ideal for large document reasoning/scanning with more safely.
4.Perplexity AI:-Uses in various backend model..

Structure Prompting:-
-----------------------
1.Role(person role)
2.Context
3.Task(what action we perform)
4.Constraints(negative constraints)
5.Output
-We can take some scenario for prompting:-
     . Use-case1:- Writing and content creation
         simple prompt->"write a cold email for google internship"
         engineering prompt->"act as a career coach.write a personalized cold email to a recruiter at google for a data science internship.mention my proficiency in python and sql.keep the tone professional but eager and limit it to 150 words."
      . Use-case2:- Coding and Technical Task
         simple prompt-> fix this code(some code)
         engineering prompt->"act as a senior python developer.review the following code for a log-in logics,identify potential security vulnerabilities snd logical errors.provide the corrected code with comments explaining each fix."

Module-2::-Core prompting technique:-
----------------------------------------
1.Zero shot prompting:-"direct order"
   -In this prompting we didn't give any example to AI but we provide a small instruction and we think that by the help of pre-trained knowledge,AI will provide the answers.
       .case-study->
           prompt: classify the sentiment of this review:"the battery life of this laptop is amazing but the screen is a bit dull."..output:-mixed/neutral

2.Few shot prompting:- the "pattern maker"
   -We have faced some problem on zero shot prompting because sometimes it failed but in Few shot prompting, we have to give 2-4 example to understand the pattern of our prompt then it gives a good response.
       . case-study->
            ex:give the customer feedback in json format.
            input/prompt->ex1: I love pizza->{sentiment: "positive","label":1}
                          ex2:the delivery eas late->{sentiment: "negative","label":0}
                          ex2:the food was okay->{sentiment: "neutral","label":0.5}

3.Chain of thought(COT):the "logical thinker:
   -This is the most important technique to solve complex problem.If we can put anything in AI ,and we give prompt "think step by step" but AI will look in full sentence and create the logic then give the output.So,it's create a little "hallucination"/confusion.
             . Use-case->
                 prompt:"a father has 15 sheep.All but 8 die.How much are left? let's think step-by-step"
                        1.Total sheep 15
                        2.All but 8 die means only 8 are left but rest sheep are die.
                        3.So only 8 sheeps are present.
                      ANS::8

4.Instruction Prompting: "framework"
   -In this prompting we can put step-by-step instruction so that it will give the required output.
     . persona(role):"act as a senior python dev"
     . Constraints(limit): "don't use external libraries.keep code under 20 lines."
     . specific Instruction: "explain the code like i am 5 years old."
   -Use-case->Writting personal email
      prompt->"act as a polite HR manager.write a rejection email for a candidate who cleared the interview but we can't hire due to budget cuts.Mention that we will keep their CV for the future.constraints->keep it simple and empathetic and don't mention the exact budget amount.

Module-3::-Advanced prompt engineering frameworks:-
------------------------------------------------------
1.ReAct Framework(reason + action):-
  -ReAct means reason + acting.
  -Before some time AI only think or AI only give the result but now on ReAct framework AI will work on the basis of a loop.Like it will think first then give the result then think again whether
  it is right or wrong then again give the result.
       . use-case->Researching a market trend using AI with browsing capabilities(like chatgpt with search or perplexity)
           prompt->"solve the following task using a thought-action-observation loop.Task:analyze the current stock performance of NVIDIA compared to it's competitors in the last 7days.
           Instruction: 1.start with a 'Thought'(what do we need to find?)  2.perform an action (search for the specific data) 3.provide an observation (summerize what we find)  4.repeat until you can provide a final recommendation for a short term investor.

2.Three of Thoughts(TOT):-
   -"three of thoughts" is more efficient than "chain of thoughts", we can say TOT is a big brother of COT.
   -In "COT" AI can think for only one line ,but in "TOT" it can segregate one line into different branches/nodes like as a tree then think it separately.
        . Use-case->In TOT the startegies are suppose will take A,B,& C in these 3 branches of a line suppose we find B will work better than C/A then they cancel C/A only take B as the resultant.
           prompt->"imagine three different experts are brainstorming a solution to this problem : how can a small local bakery increases it's sales by 50% in 3months with a budget of only 5500.

     

     