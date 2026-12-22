window.__ModuleLoader__.load({
  id: '@local/workspace-delete-reminder',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;

    const NS = 'workspace-delete-reminder';
    const MESSAGES = {
      zh: {
        title: '删除前，请先备份项目记忆',
        close: '关闭提醒',
        workspaceLabel: '工作区',
        body1: 'DSH 的删除会保留工作区文件夹和会话记录，但项目记忆和项目档案通常保存在文件夹内的 .mnemon 中。',
        note: '如果之后删除这个文件夹，或同步清理本地文件，.mnemon 里的内容也可能一并丢失。',
        body2: '需要保留的话，请先备份工作区内的 .mnemon 目录，再继续删除。',
        cancel: '返回',
        confirm: '仍要删除',
      },
      en: {
        title: 'Back up project memory before deleting',
        close: 'Close reminder',
        workspaceLabel: 'Workspace',
        body1: 'DSH keeps the workspace folder and session logs when you remove a workspace. Project memory and project documents, however, usually live in the folder\'s .mnemon directory.',
        note: 'If you later delete that folder or sync local deletions, what is in .mnemon may be lost too.',
        body2: 'To keep it, back up the workspace\'s .mnemon directory before you continue.',
        cancel: 'Go back',
        confirm: 'Delete anyway',
      },
    };

    const STYLE_TEXT = `
.wdr-root, .wdr-root * { box-sizing: border-box; }
.wdr-root {
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
}
.wdr-mask {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  background: var(--dsw-alias-bg-mask-1);
  backdrop-filter: blur(4px);
  animation: wdr-fade var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease-out);
}
.wdr-dialog {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(420px, 100%);
  max-height: 100%;
  overflow: auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  animation: wdr-enter var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease-out);
}
.wdr-dialog:focus { outline: none; }
.wdr-header {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 22px 18px 0 24px;
}
.wdr-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  margin-top: 1px;
  border-radius: 10px;
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
}
.wdr-title {
  flex: 1;
  min-width: 0;
  margin: 5px 0 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.wdr-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: 2px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.wdr-close:hover { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); }
.wdr-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 24px 0;
}
.wdr-workspace {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.wdr-workspace-label {
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--dsw-alias-label-secondary);
}
.wdr-workspace-title {
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  overflow-wrap: anywhere;
}
.wdr-workspace-path {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}
.wdr-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wdr-copy p {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}
.wdr-note {
  margin: 0;
  padding: 10px 12px;
  border-left: 2px solid var(--dsw-alias-state-warn-primary);
  border-radius: 4px 8px 8px 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent);
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.wdr-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 20px 24px 24px;
}
.wdr-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease-out),
    border-color var(--ds-transition-duration, 160ms) var(--ds-ease-in-out, ease-out);
}
.wdr-btn-secondary {
  border-color: var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-primary);
}
.wdr-btn-secondary:hover { background: var(--dsw-alias-bg-layer-1); }
.wdr-btn-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  color: var(--dsw-alias-label-primary);
}
.wdr-btn-danger:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
}
.wdr-btn:focus-visible, .wdr-close:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
@keyframes wdr-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes wdr-enter {
  from { opacity: 0; transform: translateY(4px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .wdr-mask, .wdr-dialog { animation: none; }
  .wdr-btn { transition: none; }
}
`;

    const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]';

    function createReminderStore() {
      let current = null;
      let sequence = 0;
      const queue = [];
      const listeners = new Set();

      const emit = () => {
        for (const listener of [...listeners]) listener();
      };
      const drain = () => {
        if (current !== null || queue.length === 0) return;
        const next = queue.shift();
        current = next;
        emit();
      };
      const take = () => {
        const request = current;
        if (request === null) return null;
        current = null;
        emit();
        return request;
      };

      const store = {
        subscribe(listener) {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        getSnapshot() {
          return current;
        },
        enqueue(request) {
          request.key = ++sequence;
          queue.push(request);
          drain();
        },
        confirm() {
          const request = take();
          if (request === null) return;
          let pending;
          try {
            pending = request.confirm();
          } catch (error) {
            pending = Promise.reject(error);
          }
          Promise.resolve(pending).then(drain, drain);
        },
        cancel() {
          const request = take();
          if (request === null) return;
          try {
            request.cancel();
          } finally {
            drain();
          }
        },
        dispose() {
          const pending = current === null ? [] : [current, ...queue];
          current = null;
          queue.length = 0;
          emit();
          for (const request of pending) {
            try {
              request.cancel();
            } catch {
              // The caller already received its rejection.
            }
          }
        },
      };
      return store;
    }

    function cancelledError() {
      const error = new Error('');
      error.name = 'WorkspaceDeleteCancelled';
      return error;
    }

    function WarningGlyph({ size }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true,
      },
      h('path', {
        d: 'M10.74 4.52a1.45 1.45 0 0 1 2.52 0l7.5 13.02a1.45 1.45 0 0 1-1.26 2.16h-15a1.45 1.45 0 0 1-1.26-2.16l7.5-13.02Z',
        stroke: 'currentColor', strokeWidth: 1.7, strokeLinejoin: 'round',
      }),
      h('path', {
        d: 'M12 9.1v4.1', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round',
      }),
      h('circle', { cx: 12, cy: 15.95, r: 1.02, fill: 'currentColor' }));
    }

    function CloseGlyph() {
      return h('svg', {
        width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true,
      }, h('path', {
        d: 'M3 3l8 8M11 3l-8 8', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round',
      }));
    }

    function useDialogLayer(dialogRef, open, close, layerKey) {
      const closeRef = React.useRef(close);
      closeRef.current = close;
      React.useLayoutEffect(() => {
        if (!open || dialogRef.current === null) return undefined;
        const dialog = dialogRef.current;
        const doc = dialog.ownerDocument;
        const previous = doc.activeElement instanceof HTMLElement ? doc.activeElement : null;
        const initial = dialog.querySelector('[data-wdr-autofocus]')
          ?? dialog.querySelector(FOCUSABLE)
          ?? dialog;
        // Always start a request on the safe action, including when React
        // reuses this dialog for the next request in the queue.
        initial.focus({ preventScroll: true });

        const onKeyDown = (event) => {
          if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return;
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopImmediatePropagation();
            if (!event.repeat) closeRef.current();
            return;
          }
          if (event.key !== 'Tab') return;
          // This dialog is portaled after the host's retaining dialog, whose
          // document listener would otherwise pull focus back behind us.
          event.stopImmediatePropagation();
          const items = [...dialog.querySelectorAll(FOCUSABLE)]
            .filter(item => !item.closest('[inert], [hidden]'));
          if (items.length === 0) {
            event.preventDefault();
            dialog.focus({ preventScroll: true });
            return;
          }
          const first = items[0];
          const last = items[items.length - 1];
          const active = doc.activeElement;
          const outside = !dialog.contains(active);
          if (event.shiftKey && (outside || active === dialog || active === first)) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (outside || active === dialog || active === last)) {
            event.preventDefault();
            first.focus();
          }
        };
        doc.addEventListener('keydown', onKeyDown, true);

        return () => {
          doc.removeEventListener('keydown', onKeyDown, true);
          window.setTimeout(() => {
            // Do not steal focus from a subsequent reminder or a newly opened dialog.
            if (doc.querySelector('[data-wdr-dialog]')) return;
            if (previous !== null && previous.isConnected && !previous.disabled
              && !previous.closest('[inert], [hidden]')) {
              previous.focus({ preventScroll: true });
              return;
            }
            const dialogs = [...doc.querySelectorAll('[role="dialog"][aria-modal="true"]')]
              .filter(element => element !== dialog);
            const hostDialog = dialogs[dialogs.length - 1];
            if (hostDialog === undefined) return;
            const target = hostDialog.querySelector(FOCUSABLE) ?? hostDialog;
            target.focus({ preventScroll: true });
          }, 0);
        };
      }, [open, layerKey]);
    }

    function ReminderOverlay({ store, localeStore, t }) {
      const request = React.useSyncExternalStore(store.subscribe, store.getSnapshot);
      React.useSyncExternalStore(localeStore.subscribe, localeStore.getSnapshot);
      const dialogRef = React.useRef(null);
      const headingId = React.useId();
      const workspaceInfoId = React.useId();
      const descriptionId = React.useId();
      useDialogLayer(dialogRef, request !== null, store.cancel, request?.key ?? null);
      if (request === null) return null;

      return ReactDOM.createPortal(
        h('div', { className: 'wdr-root', role: 'presentation' },
          h('div', { className: 'wdr-mask', 'aria-hidden': true, onClick: store.cancel }),
          h('div', {
            ref: dialogRef,
            className: 'wdr-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': headingId,
            'aria-describedby': `${workspaceInfoId} ${descriptionId}`,
            tabIndex: -1,
            'data-wdr-dialog': '',
          },
          h('div', { className: 'wdr-header' },
            h('span', { className: 'wdr-icon' }, h(WarningGlyph, { size: 19 })),
            h('h2', { id: headingId, className: 'wdr-title' }, t('title')),
            h('button', {
              type: 'button',
              className: 'wdr-close',
              'aria-label': t('close'),
              onClick: store.cancel,
            }, h(CloseGlyph))),
          h('div', { className: 'wdr-body' },
            h('div', { id: workspaceInfoId, className: 'wdr-workspace' },
              h('span', { className: 'wdr-workspace-label' }, t('workspaceLabel')),
              h('span', { className: 'wdr-workspace-title' }, request.title),
              request.path === '' ? null : h('span', { className: 'wdr-workspace-path' }, request.path)),
            h('div', { id: descriptionId, className: 'wdr-copy' },
              h('p', null, t('body1')),
              h('p', { className: 'wdr-note' }, t('note')),
              h('p', null, t('body2')))),
          h('div', { className: 'wdr-footer' },
            h('button', {
              type: 'button',
              className: 'wdr-btn wdr-btn-secondary',
              'data-wdr-autofocus': '',
              onClick: store.cancel,
            }, t('cancel')),
            h('button', {
              type: 'button',
              className: 'wdr-btn wdr-btn-danger',
              onClick: store.confirm,
            }, t('confirm'))))),
        document.body,
      );
    }

    return {
      inject: ['slots', 'locale', 'workspaces'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        const store = createReminderStore();
        const localeStore = {
          subscribe(listener) { return ctx.locale.subscribe(listener); },
          getSnapshot() { return ctx.locale.getSnapshot(); },
        };
        const workspaces = ctx.workspaces;

        ctx.effect(() => ctx.locale.register(NS, MESSAGES));
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-workspace-delete-reminder', '');
          style.textContent = STYLE_TEXT;
          document.head.appendChild(style);
          return () => style.remove();
        });
        ctx.effect(() => {
          const originalDelete = workspaces.delete;
          const wrappedDelete = function deleteWorkspaceWithReminder(workspaceId) {
            return new Promise((resolve, reject) => {
              let title = String(workspaceId);
              let workspacePath = '';
              try {
                const snapshot = workspaces.list?.getSnapshot?.();
                const items = snapshot?.items ?? snapshot?.workspaces ?? [];
                const workspace = items.find(item => item.workspaceId === workspaceId);
                if (workspace?.title) title = workspace.title;
                if (typeof workspace?.path === 'string') workspacePath = workspace.path;
              } catch {
                // Still show the reminder if workspace metadata is unavailable.
              }
              store.enqueue({
                workspaceId,
                title,
                path: workspacePath,
                confirm() {
                  let result;
                  try {
                    result = originalDelete.call(workspaces, workspaceId);
                  } catch (error) {
                    reject(error);
                    return Promise.reject(error);
                  }
                  return Promise.resolve(result).then(resolve, reject);
                },
                cancel() {
                  reject(cancelledError());
                },
              });
            });
          };
          workspaces.delete = wrappedDelete;
          return () => {
            store.dispose();
            if (workspaces.delete === wrappedDelete) delete workspaces.delete;
          };
        });
        ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'workspace-delete-reminder.overlay',
          order: 40,
          inject: () => ({ store, localeStore, t }),
        }, ReminderOverlay)));
      },
    };
  },
});
