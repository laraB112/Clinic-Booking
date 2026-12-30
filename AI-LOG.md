## Prompt 1:

I've attached my REST API assignment brief (a PDF). Please read all of it carefully before answering.

Project: a Clinic Booking REST API using Next.js 16 and TypeScript. No database. Data is stored in lib/appointments.ts and resets on restart.

Before writing any code, do the following:

1. Summarize every requirement in the brief, including the endpoints, status codes, data fields, and the "You're done when" checklist.
2. Break the implementation into small, ordered steps, with the required endpoints first and the bonus last.
3. Suggest the folder and file structure. Explain what each file is responsible for and why it's split that way.
4. Describe the data structure for an appointment, including the allowed status values.
5. Explain how to prevent double bookings and return 409 Conflict, including which statuses count as "taken."
6. List edge cases and tests for each endpoint, including the five requests that could break the API.
7. List any decisions the brief leaves open (for example, clinic hours or whether a cancelled booking frees its slot). Ask me about these instead of choosing for me.
8. Outline the sections the AI-LOG.md file needs, based on the brief.

Rules:
- Do not write or change any code, and do not create any files.
- Do not add features the brief doesn't ask for.
- Keep the explanations beginner-friendly. I'm still learning TypeScript and Next.js, so explain terms when you use them.
- Note any Next.js 16 specifics that matter here, such as async route params.
- Stop after the plan and wait for my approval before doing anything else. , 

------

## Prompt 2: 
Yes, proceed with removing the leftover Course-related code and implementing GET and POST for /api/appointments.

Use the @/lib/appointments import shortcut.

Please follow these instructions:

1. Implement GET and POST only. Don't touch the [id] route or the bonus page yet.
2. Explain each change you make, including the purpose of the code.
3. Keep the implementation beginner-friendly and avoid unnecessary abstractions.
4. For POST, handle invalid JSON, validate all required appointment fields, generate a unique ID, set the initial status to pending, and check for an existing booking before creating the appointment.
5. Return the appropriate HTTP status codes according to the assignment.

After implementing, show me the updated files and explain the logic. Don't proceed to the next endpoints until I review and understand this part.

-----

## Prompt 3: 
Now that all five API endpoints have been implemented and tested, I want you to challenge the API.

List 5 carefully chosen HTTP requests that could break the API or expose bugs.

For each request:
1. Specify the HTTP method and URL.
2. Provide the exact request body, if needed.
3. Explain what could go wrong.
4. State the expected behaviour and HTTP status code according to the assignment and our agreed decisions.

Important:
- Don't modify any code.
- Don't create or change any files.
- Focus on edge cases that we haven't already tested.
- Keep the explanations beginner-friendly.

Stop after listing the five requests so I can review and test them myself.

-------

### AI Mistake: Zero-Width Space Validation

The AI initially implemented the POST validation using `trim()` to check whether the `patient` and `service` fields were empty.

However, `trim()` does not remove every invisible character. In particular, it does not remove the zero-width space (`\u200B`).

I discovered this by sending a POST request with a patient name containing only `\u200B`. The API unexpectedly returned `201 Created` and saved the appointment instead of returning `400 Bad Request`.

## How I fixed it:
I asked the AI to explain different possible solutions before making any changes. After comparing the options, I chose to require at least one Unicode letter in both the `patient` and `service` fields using:

```typescript
!/\p{L}/u.test(value)
```

This allows names and service descriptions containing letters from different languages, including Arabic, while rejecting values containing only numbers, spaces, or invisible characters.

## 409 Conflict Logic

The API returns `409 Conflict` when two patients try to book the same time slot (same date and time).

A slot is considered taken if an existing appointment has a `pending` or `confirmed` status. New appointments are assigned the `pending` status by default.

If an appointment's status is `cancelled`, its slot becomes available, allowing other patients to book it.

for POST api, if a patient tries booking, first it checks if the fields are valid(before saving the appointment), if they are, it proceeds to check all appointments to verify whether there is a slot with the same date and time taken. If it finds one, it returns 409 and doesn't save the booking.

for PATCH api, it also checks for a clash, for example if there is a cancelled appointment that is changed to confirmed or pending and other patient already had booked at this slot in the meantime, it returns 409 and leaves the appointment cancelled.