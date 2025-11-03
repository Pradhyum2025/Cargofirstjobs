// ---------------------------------------------------------------------
// <copyright file="JobForm.jsx" company="CargoFirst">
// Copyright (c) CargoFirst. All rights reserved.
// </copyright>
// ---------------------------------------------------------------------

import React, { useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { addJob, updateJob } from '../store/slices/jobSlice';
import { createJob, updateJob as updateJobAPI } from '../operations/jobOperations';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

function JobForm({ onJobPosted, editJob, onCancel }) {
  const methods = useForm();
  const dispatch = useDispatch();

  useEffect(() => {
    if (editJob) {
      methods.reset({
        title: editJob.title,
        company: editJob.company,
        description: editJob.description,
        lastDate: editJob.lastDate?.split('T')[0] || editJob.lastDate
      });
    }
  }, [editJob, methods]);

  // On Submit handler
  const onSubmit = async (data) => {
    try {
      if (editJob) {
        const updatedJob = await updateJobAPI(editJob._id, data);
        dispatch(updateJob(updatedJob));
        toast.success('Job updated successfully!');
      } else {
        const newJob = await createJob(data);
        dispatch(addJob(newJob));
        toast.success('Job posted successfully!');
      }
      methods.reset();
      if (onJobPosted) {
        onJobPosted();
      }
    } catch (error) {
      console.log('Error saving job:', error);
      toast.error(error?.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <Label className htmlFor="title">Job Title</Label>
          <Input
            id="title"
            placeholder="Senior Software Engineer"
            {...methods.register('title', { required: 'Job title is required' })}
          />
          {methods.formState.errors.title && (
            <p className="text-sm text-destructive">{methods.formState.errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company Name</Label>
          <Input
            id="company"
            placeholder="Company name"
            {...methods.register('company', { required: 'Company name is required' })}
          />
          {methods.formState.errors.company && (
            <p className="text-sm text-destructive">{methods.formState.errors.company.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Job Description</Label>
          <Textarea
            id="description"
            rows={4}
            placeholder="Describe the role, responsibilities, and requrements"
            {...methods.register('description', { required: 'Job description is required' })}
          />
          {methods.formState.errors.description && (
            <p className="text-sm text-destructive">{methods.formState.errors.description.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastDate">Last Date for Application</Label>
          <Input
            id="lastDate"
            type="date"
            {...methods.register('lastDate', { required: 'Last date is required' })}
          />
          {methods.formState.errors.lastDate && (
            <p className="text-sm text-destructive">{methods.formState.errors.lastDate.message}</p>
          )}
        </div>

        <div className="flex gap-3">
          {editJob && onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} className="flex-1" size="lg">
              Cancel
            </Button>
          )}
          <Button type="submit" className="flex-1" size="lg">
            {editJob ? 'Update Job' : 'Post Job'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}

export default JobForm;
