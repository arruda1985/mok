---
status: revisado
fontes:
  - Python — asyncio | https://docs.python.org/3/library/asyncio.html
  - MDN — Programação assíncrona | https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Extensions/Async_JS
  - Python — Corrotinas e Tasks | https://docs.python.org/3/library/asyncio-task.html
  - Java — CompletableFuture | https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html
---
## Resumo

Programação assíncrona permite iniciar uma operação demorada (I/O) e continuar o trabalho sem bloquear, retomando quando o resultado chega. Não é sinônimo de paralelismo nem de simplesmente "chamar funções independentes".

## Conceitos

- **Síncrono/bloqueante**: a chamada só retorna quando termina; o código seguinte espera.
- **Assíncrono**: a chamada devolve controle imediatamente (promessa/*future*/corrotina); o resultado vem depois por *callback*, `await` ou evento.
- **Concorrência** (várias tarefas progredindo, intercaladas) ≠ **paralelismo** (execução simultânea em vários núcleos).
- Modelos: *callbacks*, *promises/futures* (`CompletableFuture` — os métodos `*Async` sem `Executor` rodam no `ForkJoinPool.commonPool()`, ou seja, em **outras threads**, ao contrário do *event loop* de thread única do asyncio/JS), **async/await** (`asyncio` em Python, JavaScript), *event loop* de thread única, *threads*, *actors*.
- Em Python: `async def` define uma corrotina. **Chamá-la só cria o objeto corrotina — ela não é agendada nem executada** até ser aguardada (`await`) ou agendada (`asyncio.run()`, `asyncio.create_task()`, `asyncio.gather()`, `TaskGroup`, mais seguro que `gather`). `await` suspende a corrotina até o resultado e devolve o controle ao *event loop*.
- Uma chamada **bloqueante** (ex.: `time.sleep`) dentro de uma corrotina **bloqueia o event loop inteiro**.
- No CPython padrão, o **GIL** limita o paralelismo de *threads* em código CPU-bound (há build opcional *free-threaded*, sem GIL, desde o 3.13; o build com GIL segue como padrão).
- Quando usar: I/O-bound (rede, disco, banco). Para CPU-bound, use processos/paralelismo.

## O que a banca cobra

- Item de 2024 mostrou três funções Python comuns (`a()`, `b()`, `c()`) chamadas em sequência, cada uma com um `print`, e afirmou que seria "programação assíncrona" porque as funções "não dependem umas das outras". Gabarito: **errado** — chamar funções independentes em sequência **não** é assíncrono; faltam corrotinas/`await`, *callbacks* ou *futures* e um mecanismo que não bloqueie a chamada.

## Pegadinhas

- Confundir **independência de dados** entre funções com assincronia.
- Confundir **multithreading** com assíncrono (threads dão concorrência, mas o código sequencial continua sequencial).
- Achar que assíncrono sempre é mais rápido (só ajuda com espera de I/O).
