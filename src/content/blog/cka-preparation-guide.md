---
title: "How to Prepare for the CKA: A Practical Guide"
description: "A practical guide to CKA preparation, from KodeKloud and Killer.sh to documentation shortcuts and exam-day habits."
date: 2026-12-29
tags: ["kubernetes", "cka", "devops", "certification"]
---

![Penguin studying Kubernetes in a developer lab](images/cka-cover.webp)

The Certified Kubernetes Administrator (CKA) is a practical exam. Preparing for it is as much about getting comfortable with the environment and managing your time as it is about learning Kubernetes.

After earning my CKA, I wanted to share the resources I used, what I found useful, and a few small tips that can make a real difference on exam day. This is not a Kubernetes course or a collection of exam questions. It is the guide I would have liked to read before starting my preparation.

![My Certified Kubernetes Administrator certificate, issued by the CNCF](images/cka-certificate.webp)

## 1. Before you start

The [CKA](https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/) is a two-hour hands-on exam. You perform tasks in Kubernetes clusters rather than answer multiple-choice questions.

Being comfortable with Linux, the terminal, YAML and basic container concepts helps. You do not need to know everything about Kubernetes before starting; that is what the preparation is for.

## 2. The two resources I recommend

### KodeKloud: the course

[Certified Kubernetes Administrator (CKA) with Practice Tests on Udemy](https://www.udemy.com/course/certified-kubernetes-administrator-with-practice-tests/) by Mumshad Mannambeth and KodeKloud is my main recommendation.

For me, it was an excellent course and great value for money. The Udemy version is particularly affordable when it is on sale. It is also available on [KodeKloud's own platform](https://kodekloud.com/courses/cka-certification-course-certified-kubernetes-administrator). What makes it so useful is the combination of explanations, browser-based labs after each topic, and mock exams at the end. You do not need to build your own cluster to get started.

I would follow the course in order, do every lab yourself, then complete the lightning labs and mock exams before moving on. The [course notes](https://notes.kodekloud.com/docs/Certified-Kubernetes-Administrator-CKA) are also useful for reviewing a specific topic without rewatching an entire video.

### Killer.sh: the final preparation

Once you are comfortable with the course labs and mocks, move on to the [Killer.sh CKA simulator](https://killer.sh/cka). It offers two different exam simulations, with detailed solutions and feedback.

In my experience, the actual CKA was easier than Killer.sh in terms of the complexity of the tasks. That is precisely why I recommend it: it pushes you beyond the expected level.

Do not get discouraged if you cannot finish everything in two hours. Use the first session to discover the environment and identify your weaknesses. Review the corrections, then attempt the other session under real exam conditions. A simulator score is feedback, not a guarantee of your certification result.

![From learning to exam-ready: KodeKloud, labs, Killer.sh, and exam](images/cka-preparation-roadmap.png)

## 3. Practise rather than collect resources

You do not need dozens of courses or a huge collection of notes. Stick to a good learning path, practise regularly, and revisit the exercises that gave you trouble.

For each topic, try the lab yourself before opening the solution. If you got stuck, understand why, then redo it later without the correction. Practise on unfamiliar variations rather than repeatedly solving the exact same exercise.

Near the end of your preparation, switch from individual topic exercises to timed sessions. The goal is to become comfortable moving from one task to another.

## 4. Where I would spend extra time

Make sure your practice covers the entire official curriculum, especially troubleshooting, cluster configuration and networking. Do not neglect newer topics like Gateway API or tools like Helm and Kustomize.

A useful habit is to keep a very short list of mistakes from your mocks. Was it a concept you did not understand, an error in the command, or simply the wrong name or namespace? Fixing the last two categories is often much quicker than revisiting a whole course.

## 5. Small terminal tricks that save time

These techniques become natural with a little practice and leave you more time to think during the exam.

- Use the `k` alias for `kubectl` and shell autocompletion if they are available.

- Use imperative commands for simple resources, such as `kubectl create deployment` and `kubectl expose`.

- Generate a YAML starting point with `--dry-run=client -o yaml > file.yaml` rather than typing a manifest from scratch. For an existing resource, inspect its live YAML first instead of recreating the whole thing.

- Use `kubectl explain` to discover fields and `--help` to see command examples without opening the browser (for example, `kubectl create rolebinding --help`).

- If you are unsure whether a resource belongs to a namespace, check with `kubectl api-resources --namespaced=false` instead of guessing.

- Use the editor you are fastest with. There is no need to become a Vim expert just for the CKA.

The [kubectl Quick Reference](https://kubernetes.io/docs/reference/kubectl/quick-reference/) is a great page to become familiar with while preparing.

## 6. Have a consistent troubleshooting method

When something does not work, do not immediately start editing files or restarting services. First identify what is failing, inspect the relevant logs and events, and make the smallest change that addresses the problem.

A particularly useful thing to practise is what to do when kubectl itself cannot reach the API server. Knowing where to start with `systemctl`, `journalctl` or `crictl` can save a lot of time. You do not need to remember every flag; use the help commands.

Always check the outcome after making a change. A successful command does not necessarily mean that the cluster is in the state requested.

## 7. Make the documentation work for you

This is one of the most important parts of CKA preparation, in my opinion. Don't spend hours memorising complete YAML manifests. Spend that time learning how to find a relevant example quickly and adapt it.

The [official allowed resources](https://docs.linuxfoundation.org/tc-docs/certification/certification-resources-allowed) include Kubernetes documentation, the Kubernetes blog, Helm documentation, Gateway API documentation and task-specific Quick Reference links, accessed through the exam environment. Check the rules before your exam, and do not assume that external links from those pages are allowed.

**My favourite documentation shortcut: search for `kind:` instead of reading the page.**

1. Search the Kubernetes documentation for the resource or topic, for example “Network Policies”.

2. Open the relevant page and press Ctrl+F.

3. Search for `kind: NetworkPolicy` to jump directly to YAML examples. The same trick works with `kind: RoleBinding`, `kind: StorageClass`, or `kind: HTTPRoute` on their respective pages.

4. Use the example's copy button, paste it into your editor, adapt the names and fields to the task, and verify your changes.

![A simplified documentation search using Ctrl+F kind: NetworkPolicy](images/cka-find-yaml.png)

If there are several examples, search for the specific field you need rather than scrolling through them all. For example, look for `namespaceSelector:` inside the Network Policies page or `default-class` on the Storage Classes page. Prefer the embedded examples; do not follow a link outside the documentation you are allowed to use.

Here are useful routes to practise:

| If you need… | Where to look |
|---|---|
| An imperative command or output flag | [kubectl Quick Reference](https://kubernetes.io/docs/reference/kubectl/quick-reference/) or `--help` |
| The schema of a Kubernetes object | `kubectl explain <resource>.<field>` |
| NetworkPolicy | [Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/); Ctrl+F `kind: NetworkPolicy` |
| RBAC | [Using RBAC Authorization](https://kubernetes.io/docs/reference/access-authn-authz/rbac/); Ctrl+F `kind: RoleBinding` |
| StorageClass | [Storage Classes](https://kubernetes.io/docs/concepts/storage/storage-classes/); Ctrl+F `kind: StorageClass` |
| Kubeadm installation or upgrade procedures | Search: Installing kubeadm, Upgrading kubeadm clusters |
| A Kustomize patch | [Declarative Management Using Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/); find “Json6902” |
| HTTPRoute | [HTTP Routing](https://gateway-api.sigs.k8s.io/guides/user-guides/http-routing/); Ctrl+F `kind: HTTPRoute` |
| Helm flags or rendering | [Helm documentation](https://helm.sh/docs/) or `helm template --help` |

Kustomize is a good example: I struggled to find JSON patch examples quickly during preparation. Once you know the page and the search term, there is no reason to spend several minutes browsing unrelated pages.

Practise your searches during the mock exams, using only the resources available on exam day. Find the example, use it, and move on.

## 8. Prepare the exam day itself

Before the exam:

- Test the computer, internet connection, webcam and microphone you will actually use.

- Run the [PSI system check](https://syscheck.bridge.psiexams.com/) and, if available in your booking email, try the Secure Browser tutorial in advance.

- Prepare your identification, clear your desk and check the current [candidate instructions](https://docs.linuxfoundation.org/tc-docs/certification/lf-handbook2).

- Be ready to check in 30 minutes early, according to your appointment instructions.

- Avoid spending the last hour doing a difficult mock exam. Rest and review a few familiar commands instead.

During the exam, start by reading the entire task. Check the cluster context, the node if SSH is required, the namespace, and all requested names and values. These small checks are much faster than redoing a task on the wrong cluster.

Prioritise the tasks you can solve comfortably. If you are stuck for too long, move on and return later. Try to keep the last 10–15 minutes for reviewing your changes. That buffer can be worth more than squeezing in another difficult task.

![Exam day loop: read, locate context, act, verify](images/cka-exam-day-loop.png)

## 9. The habits worth taking into the exam

If I had to recommend just three things, they would be:

1. Acquire real practice through KodeKloud's labs and Killer.sh.

2. Get good at locating relevant examples rather than memorising manifest syntax.

3. Read the task carefully, execute it in the right place, and verify the result.

The exam is demanding because of the time limit. You can make it much more manageable by reducing the time you lose navigating, typing and correcting small mistakes.

I hope this guide helps you approach the CKA with a little more confidence and a better idea of how to prepare. Good luck!
