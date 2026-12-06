'use server';

import { contactApplicationService, type Contact } from '@atlas/database';

import type { ContactRecord } from '../../types/contact';
import { getContactSchema, saveContactSchema } from '../validation/contact';
import { createAction, createMutationAction } from './create-action';

const EMPTY_CONTACT: ContactRecord = {
  id: null,
  email: '',
  github: '',
  linkedin: '',
  website: null,
  updatedAt: null,
};

function toContactRecord(contact: Contact): ContactRecord {
  return {
    id: contact.id,
    email: contact.email,
    github: contact.github,
    linkedin: contact.linkedin,
    website: contact.website,
    updatedAt: contact.updatedAt.toISOString(),
  };
}

/**
 * Loads the single contact record, or an empty draft when none exists yet.
 */
export const getContact = createAction(
  getContactSchema,
  async (): Promise<ContactRecord> => {
    const contacts = await contactApplicationService.getAll();
    const contact = contacts[0];
    return contact ? toContactRecord(contact) : EMPTY_CONTACT;
  },
);

/**
 * Creates the contact record on first save, then updates it in place.
 */
export const saveContact = createMutationAction(
  saveContactSchema,
  async (input): Promise<ContactRecord> => {
    const data = {
      email: input.email,
      github: input.github,
      linkedin: input.linkedin,
      website: input.website,
    };

    if (input.id === null) {
      const existing = (await contactApplicationService.getAll())[0];
      const saved = existing
        ? await contactApplicationService.update(existing.id, data)
        : await contactApplicationService.create(data);
      return toContactRecord(saved);
    }

    return toContactRecord(await contactApplicationService.update(input.id, data));
  },
);
