import { Component, Type } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Blocks } from './blocks';
import { Layouts } from './layouts';
import { Runbook } from './runbook';
import { SpartanExamples } from './spartan-examples';
import { Surfaces } from './surfaces';

const storedTheme = localStorage.getItem('bigso-theme');
if (storedTheme === 'light' || storedTheme === 'dark') {
	document.documentElement.classList.toggle('dark', storedTheme === 'dark');
	document.documentElement.classList.toggle('light', storedTheme === 'light');
}

@Component({ selector: 'layout-route-sink', standalone: true, template: '' })
class LayoutRouteSink {}

const demos: Record<string, Type<unknown>> = {
	blocks: Blocks,
	layouts: Layouts,
	runbook: Runbook,
	spartan: SpartanExamples,
	surfaces: Surfaces,
};

const requestedDemo = new URLSearchParams(location.search).get('demo');
const catalogView = demos[requestedDemo ?? 'runbook'] ?? Runbook;

void bootstrapApplication(catalogView, {
	providers: [provideRouter(requestedDemo === 'layouts' ? [{ path: '**', component: LayoutRouteSink }] : [])],
});
